import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as installed from "../implementation/web/index.ts";
import * as runtime from "../implementation/web/runtime.ts";

const file = installed.tokenFile(), tokens = installed.tokens();
test("the installed look is a valid independent token file", () => {
  assert.deepEqual(runtime.validateTokenFile(file), []);
  assert.equal(tokens.name, "sage");
  assert.equal(tokens.scheme, file.$extensions["com.clodhub.theme"].scheme);
  const document = JSON.parse(readFileSync(new URL("../interfaces/theme.json", import.meta.url), "utf8"));
  assert.deepEqual([document.info.title, document.info.version], ["com.clodhub/theme", "2.0.0"]);
});
test("each resolution and file read is isolated", () => {
  const copy = installed.tokenFile();
  copy.colour.action.primary.$value.hex = "#000000";
  assert.notDeepEqual(copy, installed.tokenFile());
  const value = installed.tokens();
  value.colour.action.primary = "#000000";
  assert.deepEqual(installed.tokens(), tokens);
});
test("readable pairs and platform palettes agree", () => {
  assert.ok(runtime.readablePairs(tokens).every(pair => pair.passes));
  const palette = runtime.shellPalette(tokens), appearance = runtime.shellAppearance(tokens);
  assert.equal(palette.dark, tokens.scheme === "dark");
  assert.match(appearance.background, /^#[0-9a-f]{6}$/);
  for (const [ink, ground] of [["onPrimary", "primary"], ["onSurface", "surface"], ["onError", "error"]]) {
    const colour = key => "#" + (palette[key] & 0xffffff).toString(16).padStart(6, "0");
    assert.ok(runtime.contrastRatio(colour(ink), colour(ground)) >= 4.5);
  }
});
test("setting absence is exact and malformed values are refused", () => {
  for (const value of ["none", "", "{{primaryColour}}"]) assert.equal(runtime.parseColourSetting(value), null);
  for (const value of [" none", "none ", " ", "blue", "hex 12345"]) {
    assert.throws(() => runtime.parseColourSetting(value), error => error.name === "InvalidColour");
  }
  assert.equal(runtime.parseColourSetting(" hex AABBCC "), "#aabbcc");
});
test("the optional colour has a declared default for installed templates", () => {
  const manifest = JSON.parse(readFileSync(new URL("../component.json", import.meta.url), "utf8"));
  const setting = manifest.collect.find(setting => setting.id === "primaryColour");
  assert.equal(setting.required, false);
  assert.equal(setting.default, "none");
  assert.equal(runtime.parseColourSetting(setting.default), null);
  assert.deepEqual(manifest.artefacts.filter(artefact => artefact.template).map(artefact => artefact.source).sort(),
    ["implementation/android/src/main/java/com/clodhub/theme/ThemeInstalled.kt",
     "implementation/apple/Sources/ThemeInstalled.swift", "implementation/web/settings.ts"]);
});
test("primary overrides cannot mutate the token file or lower contrast", () => {
  const before = JSON.stringify(file);
  const primary = tokens.scheme === "dark" ? "#ffcc33" : "#336699";
  const changed = runtime.resolveTokens(file, { primaryColour: primary });
  assert.equal(changed.colour.action.primary, primary);
  assert.ok(runtime.readablePairs(changed).every(pair => pair.passes));
  assert.throws(() => runtime.resolveTokens(file, { primaryColour: tokens.colour.surface.base }),
    error => error.name === "UnreadableTheme");
  assert.equal(JSON.stringify(file), before);
});
test("rendered variables and applied variables are identical", () => {
  const values = new Map(), expected = runtime.cssVariables(tokens);
  runtime.applyTokens(tokens, { style: { setProperty: (key, value) => values.set(key, value),
    removeProperty: key => values.delete(key) } });
  assert.deepEqual(Object.fromEntries(values), { "color-scheme": tokens.scheme, ...expected });
  const css = runtime.renderCss(tokens);
  for (const [key, value] of Object.entries(expected)) assert.ok(css.includes(`${key}: ${value};`));
});
test("font and licence delivery bytes match every platform record", () => {
  const hash = data => createHash("sha256").update(data).digest("hex");
  for (const platform of ["web", "apple", "android"]) for (const font of installed.fontFiles(tokens, platform)) {
    for (const record of [font, font.licence]) {
      const path = record.source.replace(/^components\/[^/]+\//, "../implementation/");
      assert.equal(hash(readFileSync(new URL(path, import.meta.url))), record.digest);
      assert.ok(record.destination.startsWith(platform === "web" ? "theme-fonts/" : "fonts/"));
    }
  }
});
