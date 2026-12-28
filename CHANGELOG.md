# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.2] - 2026-12-28

### Changed

- Diagnostics and hovers now use the same source ordering. Diagnostics at the same position still sort by message.
- The release checks the browser worker and the Luau agreement fixtures with Sergeant 0.34.1.

## [0.4.1] - 2026-12-18

### Changed

- The release now checks the WebAssembly package with Sergeant 0.27.1 and includes the standalone module and JavaScript loader.

## [0.4.0] - 2026-11-15

### Added

- Pretty hover tooltips, after prettify-ts: each hover has an `expanded` form (aliases unfolded, intersections of tables
  merged by Luau's normaliser), laid out one field per line and highlighted in the site's own code theme, with the
  declared form underneath. The highlighted view is rendered at build time.
- `luau-web-checker/pretty`: the hover formatter (`hoverView`, `formatType`, `highlightLine`), without WebAssembly.

## [0.3.0] - 2026-11-15

### Added

- `require`: modules added with `setSource` are named by their paths, and `require` resolves them by Luau's
  require-by-string rules (`./`, `../`, and `@alias/` with the new `aliases` option). A module added later is found
  by modules that required it earlier. The agreement tests compare a multi-module fixture with luau-lsp.
- `pluginLuauTypes` options `check: "marked"` (check only blocks marked `check`, to adopt page by page) and
  `prelude` (hidden code checked before every block); `checkSnippet` takes the prelude too.

### Changed

- `check(name)` reports only that module's own errors, not those of the modules it requires.

## [0.2.0] - 2026-11-15

### Added

- `luau-web-checker/expressive-code`: an Expressive Code plugin that type-checks every Luau code block at build
  time and makes its identifiers hoverable (Twoslash for Luau). `-- error` marks an expected error, `-- ---cut---`
  hides a prelude, and any other error fails the build. Built-in tooltips, optional links per identifier, and
  `checkSnippet` for checking a block yourself. `@expressive-code/core` is an optional peer dependency.

### Changed

- The test fixtures and examples use a neutral UI API instead of a game client's.

## [0.1.1] - 2026-11-15

### Changed

- Hover, `typeAt` and completion types name their function parameters, as editors show them:
  `(width: number, height: number) -> ()` instead of `(number, number) -> ()`. Diagnostics are unchanged.

## [0.1.0] - 2026-11-15

### Added

- Luau 0.740's Analysis, the release luau-lsp 1.70.1 uses, compiled to WebAssembly with Emscripten 6.0.13. It runs
  with the new type solver and with luau-lsp's default flags.
- `Checker` with `check` (type errors, syntax errors and lints), `hovers` (every identifier's type), `typeAt` and
  `complete`.
- Definitions files, `disabledGlobals` (luau-lsp's `types.disabledGlobals`) and a `strict` default mode.
- Agreement tests: every fixture's diagnostics must equal `luau-lsp analyze`'s.

[Unreleased]: https://github.com/Braden1996/luau-web-checker/compare/v0.4.2...HEAD
[0.4.2]: https://github.com/Braden1996/luau-web-checker/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/Braden1996/luau-web-checker/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/Braden1996/luau-web-checker/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Braden1996/luau-web-checker/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Braden1996/luau-web-checker/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Braden1996/luau-web-checker/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Braden1996/luau-web-checker/releases/tag/v0.1.0
