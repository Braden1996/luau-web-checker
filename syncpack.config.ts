import { composeSyncpackConfig } from "@sgt-build/syncpack-config";

export default composeSyncpackConfig({
  packageManager: "bun",
  exactLocalAll: true,
  // Consumers use the published peer ranges. The demos and tests use exact catalog versions.
  versionGroups: [{ dependencies: ["@expressive-code/core"], dependencyTypes: ["peer"], pinVersion: ">=0.40.0 <1" }],
});
