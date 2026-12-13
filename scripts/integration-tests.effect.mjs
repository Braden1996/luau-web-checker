/// <reference types="node" />

import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { dirname } from "node:path";
import process from "node:process";

// Sergeant 0.18.2's Bun view does not stage the generated WASM module or fixtures outside
// the test directory. This uncached task needs the built package in the checkout.
const cwd = dirname(realpathSync("node_modules"));
const libraryFixtures = "./packages/libraries/ts/dom/luau-web-checker/tests/fixtures";
const result = spawnSync(
  "bun",
  [
    "test",
    `${libraryFixtures}/agreement.test.ts`,
    `${libraryFixtures}/expressive-code.test.ts`,
    `${libraryFixtures}/queries.test.ts`,
    "./packages/runtimes/docs/fixtures/examples.test.ts",
  ],
  { cwd, stdio: "inherit" },
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
