import { base, compose } from "@sgt-build/oxlint-config";
import { worker } from "@sgt-build/oxlint-config-worker";
import { defineConfig } from "oxlint";

// Keep promise-function-async and require-await consistent for functions that forward promises.
export default defineConfig(
  compose(base, worker, {
    rules: { "typescript/return-await": ["error", "always"] },
  }),
);
