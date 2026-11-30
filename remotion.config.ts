import path from "node:path";
import { Config } from "@remotion/cli/config";

const resolveProjectImports = <ConfigType extends { resolve?: object }>(
  config: ConfigType,
): ConfigType => {
  const resolve = config.resolve as { alias?: object } | undefined;
  return {
    ...config,
    resolve: {
      ...resolve,
      alias: { ...resolve?.alias, "@": path.resolve("src") },
    },
  };
};

Config.overrideBundlerConfig(resolveProjectImports);
Config.overrideWebpackConfig(resolveProjectImports);
