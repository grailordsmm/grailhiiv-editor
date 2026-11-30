import { mkdir, mkdtemp, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, devices } from 'playwright-core';

const profileDirectory = fileURLToPath(new URL('../.reference-browser/', import.meta.url));
const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const mobile = devices['iPhone 15'];
const timeout = 15000;

function webUrl(value) {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('Use an HTTP(S) URL without embedded credentials.');
  }
  return url;
}

function screenAddress(value) {
  const url = webUrl(value);
  return `${url.origin}${url.pathname.replace(/\/$/, '')}${url.search}${url.hash}`;
}

async function readTargets(manifestPath) {
  const content = await readFile(manifestPath, 'utf8');
  const manifest = JSON.parse(content.replace(/^\uFEFF/, ''));
  if (!Array.isArray(manifest) || manifest.length === 0) {
    throw new Error('The manifest must contain a non-empty JSON array of capture targets.');
  }
  const ids = new Set();
  return manifest.map((target) => {
    const { id, url, expectedUrl = url, expectedText, device = 'desktop', cropSelector } = target;
    if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) {
      throw new Error('Give every capture target a unique lowercase ID, using hyphens between words.');
    }
    if (typeof expectedText !== 'string' || !expectedText.trim()) {
      throw new Error(`${id} needs exact visible text that identifies the requested state.`);
    }
    if (!['desktop', 'mobile'].includes(device)) {
      throw new Error(`${id} device must be desktop or mobile.`);
    }
    if (cropSelector !== undefined && (typeof cropSelector !== 'string' || !cropSelector.trim())) {
      throw new Error(`${id} cropSelector must identify a single visible element.`);
    }
    ids.add(id);
    return { id, url: webUrl(url).href, expectedUrl: webUrl(expectedUrl).href, expectedText, device, cropSelector };
  });
}

async function capture(target, outputDirectory, signedIn) {
  const device = target.device === 'mobile' ? mobile : desktop;
  const result = {
    ...target,
    startedAt: new Date().toISOString(),
    viewport: device.viewport,
    deviceScaleFactor: device.deviceScaleFactor,
    session: signedIn ? 'dedicated profile' : 'temporary signed-out profile',
  };
  let context;
  let page;
  try {
    context = await chromium.launchPersistentContext(signedIn ? profileDirectory : '', {
      ...device,
      channel: 'chrome',
      timeout,
    });
    page = context.pages()[0] ?? await context.newPage();
    page.setDefaultTimeout(timeout);
    const response = await page.goto(target.url, { waitUntil: 'domcontentloaded' });
    result.httpStatus = response?.status() ?? null;
    if (!response?.ok()) {
      throw new Error(`The page returned HTTP ${result.httpStatus ?? 'unknown'}.`);
    }
    if (screenAddress(page.url()) !== screenAddress(target.expectedUrl)) {
      throw new Error('The browser arrived at a different URL than the expected screen.');
    }
    const landmark = page.getByText(target.expectedText, { exact: true }).filter({ visible: true }).first();
    await landmark.scrollIntoViewIfNeeded();
    // Give late-loading avatars and previews time to settle. Pages with continuous requests may never idle.
    await page.waitForLoadState('networkidle', { timeout: 4000 }).catch((error) => {
      if (error.name !== 'TimeoutError') throw error;
    });
    const options = { animations: 'disabled', timeout };
    const image = target.cropSelector
      ? await page.locator(target.cropSelector).screenshot(options)
      : await page.screenshot(options);
    const finalUrl = page.url();
    if (screenAddress(finalUrl) !== screenAddress(target.expectedUrl) || !await landmark.isVisible()) {
      throw new Error('The page changed during capture.');
    }
    const filename = `${target.id}.png`;
    await writeFile(join(outputDirectory, filename), image, { flag: 'wx' });
    return {
      ...result,
      finalUrl,
      capturedAt: new Date().toISOString(),
      title: await page.title().catch(() => ''),
      status: 'captured',
      file: filename,
      usage: 'reference pending visual review and footage approval',
    };
  } catch (error) {
    return {
      ...result,
      finalUrl: page?.url().split(/[?#]/, 1)[0] ?? null,
      status: 'unavailable',
      reason: error.message,
    };
  } finally {
    await context?.close().catch(() => {});
  }
}

async function main(args) {
  if (args[0] === '--sign-in' && args.length === 2) {
    const url = webUrl(args[1]);
    const context = await chromium.launchPersistentContext(profileDirectory, {
      channel: 'chrome', headless: false, timeout,
    });
    const closed = new Promise((done) => context.once('close', done));
    const page = context.pages()[0] ?? await context.newPage();
    await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout }).catch((error) => {
      console.error(error.message);
    });
    console.log('Sign into the approved account in this window, then close Chrome to save the session.');
    await closed;
    return;
  }

  const signedIn = args[0] === '--signed-in';
  const [manifestArg, ...rest] = signedIn ? args.slice(1) : args;
  if (!manifestArg || manifestArg.startsWith('--') || rest.length) {
    throw new Error('Usage: npm run capture:references -- [--signed-in] <targets.json> or --sign-in <url>');
  }
  const manifestPath = resolve(manifestArg);
  const targets = await readTargets(manifestPath);
  const outputRoot = join(dirname(manifestPath), 'reference-captures');
  await mkdir(outputRoot, { recursive: true });
  const outputDirectory = await mkdtemp(join(outputRoot, 'run-'));
  const report = { manifest: manifestPath, results: [] };
  const reportPath = join(outputDirectory, 'report.json');
  console.log(`Reference captures: ${outputDirectory}`);
  for (const target of targets) {
    const result = await capture(target, outputDirectory, signedIn);
    report.results.push(result);
    await writeFile(`${reportPath}.tmp`, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
    await rename(`${reportPath}.tmp`, reportPath);
    console.log(`${result.id}: ${result.status}`);
  }
  if (report.results.some(({ status }) => status !== 'captured')) process.exitCode = 1;
}

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
