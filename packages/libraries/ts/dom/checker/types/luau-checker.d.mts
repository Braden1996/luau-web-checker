// Types for dist/luau-checker.mjs, the Emscripten module that scripts/build-wasm.effect.ts builds from src/wasm/checker.cpp.
// The class mirrors `Checker` in checker.cpp; its JSON strings are parsed by src/index.ts. Positions given to
// typeAt and autocomplete are 0-based; positions in the returned JSON are 1-based.

export interface NativeChecker {
  readonly addDefinitions: (packageName: string, source: string) => string;
  readonly disableGlobal: (name: string) => boolean;
  readonly setStrict: (strict: boolean) => void;
  readonly setSource: (name: string, source: string) => void;
  readonly removeSource: (name: string) => void;
  readonly setAlias: (name: string, directory: string) => void;
  readonly check: (name: string) => string;
  readonly hovers: (name: string) => string;
  readonly typeAt: (name: string, line: number, column: number) => string;
  readonly autocomplete: (name: string, line: number, column: number) => string;
  /** Frees the C++ object (embind). */
  readonly delete: () => void;
}

export interface LuauCheckerModule {
  readonly Checker: new () => NativeChecker;
}

export interface ModuleOptions {
  /** The .wasm bytes, when the caller has already fetched them. */
  wasmBinary?: ArrayBuffer | Uint8Array;
  /** Where to fetch the .wasm from (the default is next to luau-checker.mjs). */
  locateFile?: (path: string, prefix: string) => string;
}

declare function createLuauChecker(options?: ModuleOptions): Promise<LuauCheckerModule>;

export default createLuauChecker;
