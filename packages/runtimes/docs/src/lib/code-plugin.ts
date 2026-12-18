import { pluginLuauTypes } from "luau-web-checker/expressive-code";

import { siteChecker } from "./checker.ts";

export const codePlugin: ReturnType<typeof pluginLuauTypes> = pluginLuauTypes({ checker: siteChecker });
