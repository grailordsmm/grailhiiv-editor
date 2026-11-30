import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const python = fileURLToPath(new URL(
  process.platform === "win32" ? "../.narration-venv/Scripts/python.exe" : "../.narration-venv/bin/python",
  import.meta.url,
));
const generator = fileURLToPath(new URL("./narration.py", import.meta.url));
const result = spawnSync(python, ["-X", "utf8", generator, ...process.argv.slice(2)], { stdio: "inherit" });

if (result.error) {
  console.error(result.error.code === "ENOENT"
    ? "Narration environment not found. See audio/README.md for local setup."
    : result.error.message);
}
process.exitCode = result.status ?? 1;
