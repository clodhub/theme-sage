import file from "../tokens/theme.tokens.json" with { type: "json" };
import { settings } from "./settings.ts";
import * as runtime from "./runtime.ts";
export * from "./runtime.ts";
const source: unknown = file;
const problems = runtime.validateTokenFile(source);
if (problems.length) throw new runtime.ThemeError("InvalidTokenFile", problems);
const definition = source as runtime.TokenFile;
export const tokenFile = () => runtime.tokenFile(definition);
export const installedSettings = () => runtime.installedSettings(settings);
export const tokens = () => runtime.tokens(definition, settings);
export function fontFiles(tokens: runtime.Tokens, platform: runtime.Platform) {
  let slot: string;
  try { slot = runtime.componentSlot(import.meta.url); }
  catch { slot = "theme-sage"; }
  return runtime.fontFiles(tokens, platform, slot);
}
