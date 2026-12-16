// The TypeScript runtime of com.clodhub/theme 2.0.0: every method theme.json tags typescript, written from the
// drafts in recipes/webshop/authoring/theme-2.0 (README and theme.json). No imports, so it runs in browsers and in
// Node with type stripping. A look component's generated web/index.ts binds the methods that read the installed
// component (tokenFile, installedSettings, tokens, fontFiles) to its own theme.tokens.json, web/settings.ts and folder.

export type Colour = string;
export type OpaqueColour = string;
export type Scheme = "dark" | "light";
export type Platform = "web" | "apple" | "android";
export type FontRole = "heading" | "body";
export type TypeStepName = "display" | "title" | "heading" | "subheading" | "label" | "bodyLarge" | "body" | "bodySmall" | "caption";
export type Easing = [number, number, number, number];

// The token file, theme.tokens.json (theme.tokens.schema.json).
type Described<T> = T & { $description?: string };
interface TokenParts { $description?: string; $extensions?: Record<string, unknown> }
export interface ColourValue { colorSpace: "srgb"; components: number[]; alpha?: number; hex: string }
export interface PxDimension { value: number; unit: "px" }
export interface RemDimension { value: number; unit: "rem" }
export interface ColourToken extends TokenParts { $type: "color"; $value: ColourValue }
export interface DimensionToken extends TokenParts { $type: "dimension"; $value: PxDimension }
export interface FontFamilyToken extends TokenParts { $type: "fontFamily"; $value: string[] }
export interface TypographyToken {
  $type: "typography";
  $value: { fontFamily: "{font.heading}" | "{font.body}"; fontSize: RemDimension; fontWeight: number; letterSpacing: PxDimension; lineHeight: number };
  $description?: string;
  $extensions?: { "com.clodhub.theme"?: { compactFontSize?: RemDimension }; [key: string]: unknown };
}
export interface ShadowValue { color: ColourValue; offsetX: PxDimension; offsetY: PxDimension; blur: PxDimension; spread: PxDimension; inset?: boolean }
export interface ShadowToken extends TokenParts { $type: "shadow"; $value: ShadowValue[] }
export interface DurationToken extends TokenParts { $type: "duration"; $value: { value: number; unit: "ms" | "s" } }
export interface CubicBezierToken extends TokenParts { $type: "cubicBezier"; $value: Easing }
export interface FontAxis { tag: string; min: number; max: number; default: number }
export interface FontFile {
  packaged: string; installed: string; format: "truetype" | "opentype" | "woff2"; sha256: string; postScriptName: string;
  style: "normal" | "italic"; weight: { min: number; max: number }; axes?: FontAxis[]; platforms: Platform[];
}
export interface FontLicence { spdx: string; packaged: string; installed: string; notice: string; sha256: string; copyright: string; reservedNames: string[] }
export interface FontSource { repository: string; revision: string; path: string; purl: string }
export interface FontRecord { family: string; files: FontFile[]; fallbacks: string[]; licence: FontLicence; source: FontSource }
export interface ThemeExtension { name: string; scheme: Scheme; fonts: FontRecord[] }
export interface TokenFile {
  $description?: string;
  colour: Described<{
    surface: Described<{ base: ColourToken; default: ColourToken; raised?: ColourToken }>;
    text: Described<{ primary: ColourToken; secondary?: ColourToken; muted: ColourToken }>;
    action: Described<{ primary: ColourToken; onPrimary: ColourToken; primaryHover?: ColourToken; primaryPressed?: ColourToken }>;
    border: Described<{ default: ColourToken }>;
    status: Described<{ error: ColourToken; success: ColourToken; warning: ColourToken; info?: ColourToken }>;
    extra?: { [name: string]: ColourToken | string | undefined };
  }>;
  font: Described<Record<FontRole, FontFamilyToken>>;
  type: Described<Record<TypeStepName, TypographyToken>>;
  space: Described<{
    inline: Described<{ gap: DimensionToken }>;
    control: Described<{ gap: DimensionToken; padding: DimensionToken }>;
    panel: Described<{ padding: DimensionToken }>;
    section: Described<{ gap: DimensionToken }>;
  }>;
  radius: Described<Record<"tag" | "control" | "panel" | "pill", DimensionToken>>;
  shadow: Described<Record<"raised" | "floating" | "overlay", ShadowToken>>;
  motion: Described<{
    duration: Described<Record<"short" | "medium" | "long", DurationToken>>;
    easing: Described<Record<"standard" | "enter" | "exit", CubicBezierToken>>;
  }>;
  $extensions: { "com.clodhub.theme": ThemeExtension; [key: string]: unknown };
}

// The resolved look (theme.json Tokens).
export interface TypeStep { family: FontRole; size: number; compactSize: number; weight: number; lineHeight: number; letterSpacing: number }
export interface Shadow { colour: Colour; x: number; y: number; blur: number; spread: number; inset: boolean }
export interface TokenColours {
  surface: { base: OpaqueColour; default: Colour; raised: Colour };
  text: { primary: Colour; secondary: Colour; muted: Colour };
  action: { primary: OpaqueColour; onPrimary: OpaqueColour; primaryHover: OpaqueColour; primaryPressed: OpaqueColour };
  border: { default: Colour };
  status: { error: Colour; success: Colour; warning: Colour; info: Colour };
  extra: Record<string, Colour>;
}
export interface Tokens {
  name: string;
  scheme: Scheme;
  colour: TokenColours;
  derived: string[];
  font: Record<FontRole, string[]>;
  type: Record<TypeStepName, TypeStep>;
  space: { inline: { gap: number }; control: { gap: number; padding: number }; panel: { padding: number }; section: { gap: number } };
  radius: Record<"tag" | "control" | "panel" | "pill", number>;
  shadow: Record<"raised" | "floating" | "overlay", Shadow[]>;
  motion: { duration: Record<"short" | "medium" | "long", number>; easing: Record<"standard" | "enter" | "exit", Easing> };
  fonts: FontRecord[];
}
export interface ThemeSettings { primaryColour?: string | null }
export interface ReadablePair { foreground: string; background: string; ratio: number; minimum: number; passes: boolean }
export type CssVariables = Record<string, string>;
export interface StyleTarget { style: { setProperty(name: string, value: string): void; removeProperty(name: string): void } }
export interface FontAssetLicence { source: string; destination: string; digest: string }
export interface FontAsset { source: string; destination: string; digest: string; licence: FontAssetLicence }
export interface TailwindPreset { theme: { extend: Record<string, Record<string, unknown>> } }
export type ColourTableName =
  | "surfaceBase" | "surfaceDefault" | "surfaceRaised" | "textPrimary" | "textSecondary" | "textMuted" | "actionPrimary" | "actionOnPrimary"
  | "actionPrimaryHover" | "actionPrimaryPressed" | "borderDefault" | "statusError" | "statusSuccess" | "statusWarning" | "statusInfo";
export type ColourTable = Record<ColourTableName, OpaqueColour>;
export interface ShellAppearance { scheme: Scheme; tint: OpaqueColour; background: OpaqueColour; foreground: OpaqueColour }
export type ShellPaletteRole =
  | "primary" | "onPrimary" | "primaryContainer" | "onPrimaryContainer" | "secondary" | "onSecondary" | "background" | "onBackground"
  | "surface" | "onSurface" | "surfaceVariant" | "onSurfaceVariant" | "surfaceContainer" | "surfaceContainerHigh"
  | "surfaceContainerHighest" | "outline" | "outlineVariant" | "error" | "onError";
export type ShellPalette = { dark: boolean } & Record<ShellPaletteRole, number>;

// The three refusals (theme.json components.errors), the same name, code and data on every platform.
export type ThemeErrorName = "InvalidTokenFile" | "InvalidColour" | "UnreadableTheme";
export type ThemeErrorData = string[] | string | ReadablePair[];
const ERRORS = {
  InvalidTokenFile: { code: 1, message: "the token file does not validate" },
  InvalidColour: { code: 2, message: "the setting is not a colour: write hex and six hexadecimal digits, such as hex C9A84C" },
  UnreadableTheme: { code: 3, message: "a readable pair falls short of its minimum" },
} as const;

export class ThemeError extends Error {
  declare name: ThemeErrorName;
  readonly code: 1 | 2 | 3;
  readonly data: ThemeErrorData;
  constructor(name: ThemeErrorName, data: ThemeErrorData) {
    const detail = typeof data === "string" ? JSON.stringify(data)
      : data.map((item) => typeof item === "string" ? item : `${item.foreground} on ${item.background} ${item.ratio}`).join("; ");
    super(`${ERRORS[name].message}: ${detail}`);
    this.name = name;
    this.code = ERRORS[name].code;
    this.data = data;
  }
}

const STEPS: TypeStepName[] = ["display", "title", "heading", "subheading", "label", "bodyLarge", "body", "bodySmall", "caption"];
const ROLES = [
  "surface.base", "surface.default", "surface.raised", "text.primary", "text.secondary", "text.muted", "action.primary", "action.onPrimary",
  "action.primaryHover", "action.primaryPressed", "border.default", "status.error", "status.success", "status.warning", "status.info",
];
const GENERIC_FAMILIES = new Set([
  "serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded", "math", "emoji", "fangsong",
]);
const MINIMUM = 4.5;
const WHITE = "#ffffff";
const BLACK = "#000000";

// The readable pairs of README 1.6, in readablePairs' order.
const PAIRS: [string, string][] = [
  ...["text.primary", "text.secondary", "text.muted", "action.primary", "action.primaryHover", "action.primaryPressed"]
    .flatMap((fg) => ["surface.base", "surface.default", "surface.raised"].map((bg): [string, string] => [fg, bg])),
  ...["action.primary", "action.primaryHover", "action.primaryPressed"].map((bg): [string, string] => ["action.onPrimary", bg]),
  ...["status.error", "status.success", "status.warning", "status.info"]
    .flatMap((fg) => ["surface.base", "surface.default"].map((bg): [string, string] => [fg, bg])),
];

// ---- Colours ----

interface Rgba { r: number; g: number; b: number; a: number }

// The alpha byte every platform uses (README 1.7).
export function alphaByte(alpha: number): number {
  return Math.floor(alpha * 255 + 0.5);
}

function parseColour(colour: Colour, what = "colour"): Rgba {
  const m = typeof colour === "string" ? /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/i.exec(colour) : null;
  if (!m) throw new TypeError(`${what} is not #rrggbb or #rrggbbaa: ${String(colour)}`);
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16), a: m[4] === undefined ? 255 : parseInt(m[4], 16) };
}

function parseOpaque(colour: OpaqueColour, what: string): Rgba {
  const rgba = parseColour(colour, what);
  if (rgba.a !== 255) throw new TypeError(`${what} must be opaque: ${colour}`);
  return rgba;
}

const byteHex = (n: number) => n.toString(16).padStart(2, "0");

function formatColour(c: Rgba): Colour {
  return `#${byteHex(c.r)}${byteHex(c.g)}${byteHex(c.b)}${c.a === 255 ? "" : byteHex(c.a)}`;
}

function tokenColour(value: ColourValue): Colour {
  const byte = alphaByte(value.alpha ?? 1);
  return byte === 255 ? value.hex : value.hex + byteHex(byte);
}

function over(c: Rgba, g: Rgba): Rgba {
  const a = c.a / 255;
  const channel = (x: number, y: number) => Math.floor(x * a + y * (1 - a) + 0.5);
  return { r: channel(c.r, g.r), g: channel(c.g, g.g), b: channel(c.b, g.b), a: 255 };
}

// Each channel byte in linear light: v ≤ 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 with v = byte / 255,
// evaluated once in Node and written with 17 significant digits, so no platform computes a power.
export const LINEAR: readonly number[] = Object.freeze([
  0.0000000000000000, 0.00030352698354883752, 0.00060705396709767503, 0.00091058095064651249, 0.0012141079341953501, 0.0015176349177441874,
  0.0018211619012930250, 0.0021246888848418626, 0.0024282158683907001, 0.0027317428519395373, 0.0030352698354883748, 0.0033465357638991608,
  0.0036765073240474359, 0.0040247170184963066, 0.0043914420374102934, 0.0047769534806937292, 0.0051815167023383860, 0.0056053916242027229,
  0.0060488330228570539, 0.0065120907925944752, 0.0069954101872653869, 0.0074990320432261753, 0.0080231929853849943, 0.0085681256180693069,
  0.0091340587022207872, 0.0097212173202378491, 0.010329823029626936, 0.010960094006488246, 0.011612245179743885, 0.012286488356915872,
  0.012983032342173012, 0.013702083047289686, 0.014443843596092545, 0.015208514422912709, 0.015996293365509631, 0.016807375752887384,
  0.017641954488384078, 0.018500220128379697, 0.019382360956935723, 0.020288563056652401, 0.021219010376003555, 0.022173884793387381,
  0.023153366178110410, 0.024157632448504756, 0.025186859627361630, 0.026241221894849898, 0.027320891639074894, 0.028426039504420793,
  0.029556834437808800, 0.030713443732993635, 0.031896033073011532, 0.033104766570885055, 0.034339806808682170, 0.035601314875020343,
  0.036889450401100039, 0.038204371595346502, 0.039546235276732837, 0.040915196906853191, 0.042311410620809675, 0.043735029256973465,
  0.045186204385675541, 0.046665086336880095, 0.048171824226889419, 0.049706565984127232, 0.051269458374043238, 0.052860647023180246,
  0.054480276442442369, 0.056128490049600091, 0.057805430191067229, 0.059511238162981199, 0.061246054231617608, 0.063010017653167674,
  0.064803266692905773, 0.066625938643772892, 0.068478169844400166, 0.070360095696595876, 0.072271850682317479, 0.074213568380149628,
  0.076185381481307851, 0.078187421805186327, 0.080219820314468324, 0.082282707129814794, 0.084376211544148816, 0.086500462036549763,
  0.088655586285772942, 0.090841711183407683, 0.093058962846687451, 0.095307466630964705, 0.097587347141862457, 0.099898728247113891,
  0.10224173308810132, 0.10461648409110419, 0.10702310297826761, 0.10946171077829933, 0.11193242783690560, 0.11443537382697373,
  0.11697066775851084, 0.11953842798834562, 0.12213877222960187, 0.12477181756095049, 0.12743768043564743, 0.13013647669036429,
  0.13286832155381798, 0.13563332965520566, 0.13843161503245183, 0.14126329114027164, 0.14412847085805777, 0.14702726649759498,
  0.14995978981060856, 0.15292615199615017, 0.15592646370782740, 0.15896083506088041, 0.16202937563911099, 0.16513219450166761,
  0.16826940018969075, 0.17144110073282259, 0.17464740365558504, 0.17788841598362912, 0.18116424424986022, 0.18447499450044100,
  0.18782077230067787, 0.19120168274079138, 0.19461783044157580, 0.19806931955994886, 0.20155625379439707, 0.20507873639031693,
  0.20863687014525575, 0.21223075741405523, 0.21586050011389926, 0.21952619972926921, 0.22322795731680850, 0.22696587351009836,
  0.23074004852434915, 0.23455058216100522, 0.23839757381227100, 0.24228112246555486, 0.24620132670783548, 0.25015828472995344,
  0.25415209433082675, 0.25818285292159582, 0.26225065752969623, 0.26635560480286247, 0.27049779101306581, 0.27467731206038465,
  0.27889426347681040, 0.28314874042999211, 0.28744083772691748, 0.29177064981753587, 0.29613827079832111, 0.30054379441577650,
  0.30498731406988627, 0.30946892281750854, 0.31398871337571754, 0.31854677812509186, 0.32314320911295075, 0.32777809805654218,
  0.33245153634617935, 0.33716361504833037, 0.34191442490866092, 0.34670405635502960, 0.35153259950043936, 0.35640014414594351,
  0.36130677978350950, 0.36625259559883949, 0.37123768047414912, 0.37626212299090650, 0.38132601143253014, 0.38642943378704903,
  0.39157247774972326, 0.39675523072562685, 0.40197777983219579, 0.40724021190173670, 0.41254261348390375, 0.41788507084813747,
  0.42326766998607168, 0.42869049661390662, 0.43415363617474895, 0.43965717384091879, 0.44520119451622786, 0.45078578283822346,
  0.45641102318040466, 0.46207699965440707, 0.46778379611215898, 0.47353149614800955, 0.47932018310082680, 0.48514994005607037,
  0.49102084984783562, 0.49693299506087041, 0.50288645803256871, 0.50888132085493376, 0.51491766537652139, 0.52099557320435430,
  0.52711512570581309, 0.53327640401050524, 0.53947948901210718, 0.54572446137018660, 0.55201140151200012, 0.55834038963426791,
  0.56471150570492923, 0.57112482946487308, 0.57758044042965062, 0.58407841789116410, 0.59061884091933692, 0.59720178836376336,
  0.60382733885533779, 0.61049557080786476, 0.61720656241965111, 0.62396039167507611, 0.63075713634614683, 0.63759687399403264,
  0.64447968197058214, 0.65140563741982416, 0.65837481727944847, 0.66538729828227205, 0.67244315695768753, 0.67954246963309384,
  0.68668531243531350, 0.69387176129198991, 0.70110189193297312, 0.70837577989168676, 0.71569350050648073, 0.72305512892196933,
  0.73046074009035367, 0.73791040877273084, 0.74540420954038744, 0.75294221677607787, 0.76052450467529242, 0.76815114724750699,
  0.77582221831742360, 0.78353779152619352, 0.79129794033263023, 0.79910273801440901, 0.80695225766925160, 0.81484657221610124,
  0.82278575439628354, 0.83076987677465464, 0.83879901174074001, 0.84687323150985805, 0.85499260812423383, 0.86315721345410235,
  0.87136711919879717, 0.87962239688783173, 0.88792311788196632, 0.89626935337426639, 0.90466117439114957, 0.91309865179341920,
  0.92158185627729461, 0.93011085837542373, 0.93868572845788800, 0.94730653673319987, 0.95597335324928612, 0.96468624789446511,
  0.97344529039841254, 0.98225055033311715, 0.99110209711382979, 1.0000000000000000,
]);

function luminance(c: Rgba): number {
  return 0.2126 * LINEAR[c.r] + 0.7152 * LINEAR[c.g] + 0.0722 * LINEAR[c.b];
}

function ratioOf(foreground: Rgba, ground: Rgba): number {
  const a = luminance(foreground.a === 255 ? foreground : over(foreground, ground));
  const b = luminance(ground);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// hslToRgb and rgbToHsl as CSS Color 4 publishes them (W3C Candidate Recommendation Draft, 1 December 2026,
// sections 7.1 and 7.2), types added: saturation and lightness in percent, evaluated in binary64 in this order.
function hslToRgb(hue: number, sat: number, light: number): number[] {

    sat /= 100;
    light /= 100;

    function f(n: number) {
        let k = (n + hue/30) % 12;
        let a = sat * Math.min(light, 1 - light);
        return light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    }

    return [f(0), f(8), f(4)];
}

function rgbToHsl (red: number, green: number, blue: number): number[] {
    let max = Math.max(red, green, blue);
    let min = Math.min(red, green, blue);
    let [hue, sat, light] = [NaN, 0, (min + max)/2];
    let d = max - min;
    let epsilon = 1 / 100000;   // max Sat is 1, in this code

    if (d !== 0) {
        sat = (Math.abs(light) <= epsilon || Math.abs(1 - light) < epsilon)
            ? 0
            : (max - light) / Math.min(light, 1 - light);

        switch (max) {
            case red:   hue = (green - blue) / d + (green < blue ? 6 : 0); break;
            case green: hue = (blue - red) / d + 2; break;
            case blue:  hue = (red - green) / d + 4;
        }

        hue = hue * 60;
    }

    // Very out of gamut colors can produce negative saturation
    // If so, just rotate the hue by 180 and use a positive saturation
    // see https://github.com/w3c/csswg-drafts/issues/9222
    if (sat < 0) {
        hue += 180;
        sat = Math.abs(sat);
    }

    if (hue >= 360) {
        hue -= 360;
    }

    if (sat <= epsilon) {
        hue = NaN;
        sat = 0;
    }

    return [hue, sat * 100, light * 100];
}

// Channels from bytes ÷ 255; a NaN hue read as 0; each channel byte floor(v × 255 + 0.5) of the binary64 result.
function hslOf(colour: OpaqueColour): number[] {
  const c = parseOpaque(colour, "the colour");
  return rgbToHsl(c.r / 255, c.g / 255, c.b / 255);
}

function fromHsl(hue: number, sat: number, light: number): OpaqueColour {
  const byte = (v: number) => Math.floor(v * 255 + 0.5);
  const [r, g, b] = hslToRgb(Number.isNaN(hue) ? 0 : hue, sat, light);
  return formatColour({ r: byte(r), g: byte(g), b: byte(b), a: 255 });
}

function checkAmount(value: number, min: number, max: number, what: string): void {
  if (typeof value !== "number" || !(value >= min && value <= max)) throw new RangeError(`${what} must be a number from ${min} to ${max}: ${value}`);
}

// A colour drawn over an opaque ground: per channel floor(colour × a + ground × (1 - a) + 0.5) in binary64, a the alpha byte ÷ 255.
export function colourOver(colour: Colour, ground: OpaqueColour): OpaqueColour {
  return formatColour(over(parseColour(colour), parseOpaque(ground, "the ground")));
}

// Per channel floor(from + (to - from) × amount + 0.5) in binary64.
export function colourMix(from: OpaqueColour, to: OpaqueColour, amount: number): OpaqueColour {
  const x = parseOpaque(from, "from"), y = parseOpaque(to, "to");
  checkAmount(amount, 0, 1, "amount");
  const channel = (x: number, y: number) => Math.floor(x + (y - x) * amount + 0.5);
  return formatColour({ r: channel(x.r, y.r), g: channel(x.g, y.g), b: channel(x.b, y.b), a: 255 });
}

// Lightness from 0 to 1 (rgbToHsl's ÷ 100) plus delta, kept within 0.05 to 0.95, then × 100 for hslToRgb.
export function adjustLightness(colour: OpaqueColour, delta: number): OpaqueColour {
  checkAmount(delta, -1, 1, "delta");
  const [hue, sat, light] = hslOf(colour);
  return fromHsl(hue, sat, Math.min(0.95, Math.max(0.05, light / 100 + delta)) * 100);
}

export function withLightness(colour: OpaqueColour, lightness: number): OpaqueColour {
  checkAmount(lightness, 0, 1, "lightness");
  const [hue, sat] = hslOf(colour);
  return fromHsl(hue, sat, lightness * 100);
}

// The contrast ratio of the Web Content Accessibility Guidelines 2, a foreground with alpha drawn over the ground first.
export function contrastRatio(foreground: Colour, ground: OpaqueColour): number {
  return ratioOf(parseColour(foreground, "the foreground"), parseOpaque(ground, "the ground"));
}

export function moreReadable(first: Colour, second: Colour, ground: OpaqueColour): Colour {
  return contrastRatio(first, ground) >= contrastRatio(second, ground) ? first : second;
}

export function extraColour(tokens: Tokens, name: string): Colour | null {
  const extra = tokens.colour.extra;
  return Object.hasOwn(extra, name) ? extra[name] : null;
}

// ---- The primary colour setting ----

const COLOUR_SETTING = /^\s*(?:[hH][eE][xX]\s+|#)?([0-9a-fA-F]{6})\s*$/;

// #rrggbb in lower case, or null for none, an empty value or a value still in its {{primaryColour}} form.
export function parseColourSetting(value: string): OpaqueColour | null {
  if (value === "none" || value === "" || value === "{{primaryColour}}") return null;
  const m = typeof value === "string" ? COLOUR_SETTING.exec(value) : null;
  if (!m) throw new ThemeError("InvalidColour", typeof value === "string" ? value : String(value));
  return `#${m[1].toLowerCase()}`;
}

// ---- Resolution ----

const roleOf = (colour: TokenColours, path: string): Colour =>
  (colour as unknown as Record<string, Record<string, Colour>>)[path.slice(0, path.indexOf("."))][path.slice(path.indexOf(".") + 1)];

const floor2 = (ratio: number) => Math.floor(ratio * 100) / 100;

function pairsOf(colour: TokenColours): ReadablePair[] {
  const base = parseOpaque(colour.surface.base, "colour.surface.base");
  const panel = over(parseColour(colour.surface.default, "colour.surface.default"), base);
  const grounds: Record<string, Rgba> = {
    "surface.base": base,
    "surface.default": panel,
    "surface.raised": over(parseColour(colour.surface.raised, "colour.surface.raised"), panel),
  };
  for (const fill of ["action.primary", "action.primaryHover", "action.primaryPressed"]) grounds[fill] = over(parseColour(roleOf(colour, fill), `colour.${fill}`), base);
  return PAIRS.map(([fg, bg]) => {
    const ratio = ratioOf(parseColour(roleOf(colour, fg), `colour.${fg}`), grounds[bg]);
    return { foreground: `colour.${fg}`, background: `colour.${bg}`, ratio, minimum: MINIMUM, passes: ratio >= MINIMUM };
  });
}

// The colour roles, the optional ones derived when the file leaves them out (README 1.4) and the setting applied (1.5).
function resolveColours(file: TokenFile, primary: OpaqueColour | null): { colour: TokenColours; derived: string[] } {
  const c = file.colour;
  const written = (token: ColourToken | undefined) => token === undefined ? undefined : tokenColour(token.$value);
  const derived = new Set<string>();
  const role = (path: string, value: Colour | undefined, derive: () => Colour): Colour => {
    if (value !== undefined) return value;
    derived.add(path);
    return derive();
  };
  const dark = file.$extensions["com.clodhub.theme"].scheme === "dark";
  const base = tokenColour(c.surface.base.$value);
  const surface = tokenColour(c.surface.default.$value);
  const text = tokenColour(c.text.primary.$value);
  const action = primary ?? tokenColour(c.action.primary.$value);
  const panel = colourOver(surface, base);
  const raised = role("surface.raised", written(c.surface.raised), () => colourMix(panel, colourOver(text, panel), 0.08));
  const secondary = role("text.secondary", written(c.text.secondary), () => text);
  const hover = role("action.primaryHover", primary === null ? written(c.action.primaryHover) : undefined, () => adjustLightness(action, dark ? 0.1 : -0.1));
  const pressed = role("action.primaryPressed", primary === null ? written(c.action.primaryPressed) : undefined, () => adjustLightness(action, dark ? 0.2 : -0.2));
  const info = role("status.info", written(c.status.info), () => action);
  let onPrimary = tokenColour(c.action.onPrimary.$value);
  if (primary !== null) {
    const lowest = (colour: Colour) => Math.min(...[action, hover, pressed].map((fill) => contrastRatio(colour, fill)));
    if (lowest(onPrimary) < MINIMUM) {
      const chosen = lowest(WHITE) >= lowest(BLACK) ? WHITE : BLACK;
      if (chosen !== onPrimary) derived.add("action.onPrimary");
      onPrimary = chosen;
    }
  }
  const extra: Record<string, Colour> = {};
  for (const [name, token] of Object.entries(c.extra ?? {})) if (name !== "$description" && typeof token === "object") extra[name] = tokenColour(token.$value);
  return {
    colour: {
      surface: { base, default: surface, raised },
      text: { primary: text, secondary, muted: tokenColour(c.text.muted.$value) },
      action: { primary: action, onPrimary, primaryHover: hover, primaryPressed: pressed },
      border: { default: tokenColour(c.border.default.$value) },
      status: { error: tokenColour(c.status.error.$value), success: tokenColour(c.status.success.$value), warning: tokenColour(c.status.warning.$value), info },
      extra,
    },
    derived: ROLES.filter((path) => derived.has(path)).map((path) => `colour.${path}`),
  };
}

const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value));

function typeStep(token: TypographyToken): TypeStep {
  const v = token.$value;
  return {
    family: v.fontFamily === "{font.heading}" ? "heading" : "body",
    size: v.fontSize.value,
    compactSize: token.$extensions?.["com.clodhub.theme"]?.compactFontSize?.value ?? v.fontSize.value,
    weight: v.fontWeight,
    lineHeight: v.lineHeight,
    letterSpacing: v.letterSpacing.value,
  };
}

const shadows = (token: ShadowToken): Shadow[] => token.$value.map((s) => ({
  colour: tokenColour(s.color), x: s.offsetX.value, y: s.offsetY.value, blur: s.blur.value, spread: s.spread.value, inset: s.inset === true,
}));

// Whole milliseconds in binary64: floor(value + 0.5) for ms, floor(value × 1000 + 0.5) for seconds.
const milliseconds = ({ $value: { value, unit } }: DurationToken) => Math.floor((unit === "s" ? value * 1000 : value) + 0.5);

// The tokens consumers read. Throws ThemeError: InvalidTokenFile, InvalidColour or UnreadableTheme.
export function resolveTokens(file: TokenFile, settings: ThemeSettings = {}): Tokens {
  const problems = validateTokenFile(file);
  if (problems.length > 0) throw new ThemeError("InvalidTokenFile", problems);
  const setting = (settings ?? {}).primaryColour;
  const primary = setting === undefined || setting === null ? null : parseColourSetting(setting);
  const { colour, derived } = resolveColours(file, primary);
  const failing = pairsOf(colour).filter((pair) => !pair.passes);
  if (failing.length > 0) throw new ThemeError("UnreadableTheme", failing.map((pair) => ({ ...pair, ratio: floor2(pair.ratio) })));
  const ext = file.$extensions["com.clodhub.theme"];
  const px = (token: DimensionToken) => token.$value.value;
  return {
    name: ext.name,
    scheme: ext.scheme,
    colour,
    derived,
    font: { heading: [...file.font.heading.$value], body: [...file.font.body.$value] },
    type: Object.fromEntries(STEPS.map((step) => [step, typeStep(file.type[step])])) as Record<TypeStepName, TypeStep>,
    space: {
      inline: { gap: px(file.space.inline.gap) },
      control: { gap: px(file.space.control.gap), padding: px(file.space.control.padding) },
      panel: { padding: px(file.space.panel.padding) },
      section: { gap: px(file.space.section.gap) },
    },
    radius: { tag: px(file.radius.tag), control: px(file.radius.control), panel: px(file.radius.panel), pill: px(file.radius.pill) },
    shadow: { raised: shadows(file.shadow.raised), floating: shadows(file.shadow.floating), overlay: shadows(file.shadow.overlay) },
    motion: {
      duration: { short: milliseconds(file.motion.duration.short), medium: milliseconds(file.motion.duration.medium), long: milliseconds(file.motion.duration.long) },
      easing: { standard: [...file.motion.easing.standard.$value] as Easing, enter: [...file.motion.easing.enter.$value] as Easing, exit: [...file.motion.easing.exit.$value] as Easing },
    },
    fonts: copy(ext.fonts),
  };
}

export function readablePairs(tokens: Tokens): ReadablePair[] {
  return pairsOf(tokens.colour);
}

// ---- The installed component ----
// The generated copy binds these to the component's own files: tokenFile(file), installedSettings(rawSettings),
// tokens(file, rawSettings), file being ../theme.tokens.json and rawSettings what clod renders in web/settings.ts.

export function tokenFile(file: TokenFile): TokenFile {
  return copy(file);
}

export function installedSettings(rendered: { primaryColour?: unknown }): ThemeSettings {
  const value = rendered?.primaryColour;
  if (value === undefined || value === null) return { primaryColour: null };
  if (typeof value !== "string") throw new ThemeError("InvalidColour", String(value));
  return { primaryColour: parseColourSetting(value) === null ? null : value };
}

export function tokens(file: TokenFile, rendered: { primaryColour?: unknown }): Tokens {
  return resolveTokens(tokenFile(file), installedSettings(rendered));
}

// The folder below components/ that holds a module: componentSlot(import.meta.url) in components/theme/web/index.ts is "theme".
export function componentSlot(moduleUrl: string): string {
  const parts = new URL(moduleUrl).pathname.split("/");
  for (let i = parts.length - 3; i >= 0; i--) if (parts[i] === "components" && /^[a-z][a-z0-9-]*$/.test(parts[i + 1])) return parts[i + 1];
  throw new Error(`not in a folder below components/: ${moduleUrl}`);
}

// ---- Web ----

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
// Generic families and keywords such as -apple-system stay unquoted; quoting would make them family names.
const cssFamily = (name: string) => GENERIC_FAMILIES.has(name) || /^-[A-Za-z][A-Za-z0-9-]*$/.test(name) ? name : `"${name}"`;
const cssShadow = (list: Shadow[]) =>
  list.map((s) => `${s.inset ? "inset " : ""}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.colour}`).join(", ");

export function cssVariables(tokens: Tokens): CssVariables {
  const vars: CssVariables = {};
  const base = parseOpaque(tokens.colour.surface.base, "colour.surface.base");
  const colour = (name: string, value: Colour) => {
    const drawn = over(parseColour(value, name), base);
    vars[`--colour-${name}`] = value;
    vars[`--colour-${name}-rgb`] = `${drawn.r} ${drawn.g} ${drawn.b}`;
  };
  for (const path of ROLES) colour(kebab(path.replace(".", "-")), roleOf(tokens.colour, path));
  for (const [name, value] of Object.entries(tokens.colour.extra)) colour(`extra-${kebab(name)}`, value);
  vars["--font-heading"] = tokens.font.heading.map(cssFamily).join(", ");
  vars["--font-body"] = tokens.font.body.map(cssFamily).join(", ");
  for (const step of STEPS) {
    const t = tokens.type[step], name = `--type-${kebab(step)}`;
    vars[`${name}-family`] = `var(--font-${t.family})`;
    vars[`${name}-weight`] = `${t.weight}`;
    vars[`${name}-line-height`] = `${t.lineHeight}`;
    vars[`${name}-letter-spacing`] = `${t.letterSpacing}px`;
    vars[`${name}-size-regular`] = `${t.size}rem`;
    vars[`${name}-size-compact`] = `${t.compactSize}rem`;
    vars[`${name}-size`] = `var(${name}-size-regular)`;
  }
  const s = tokens.space;
  vars["--space-inline-gap"] = `${s.inline.gap}px`;
  vars["--space-control-gap"] = `${s.control.gap}px`;
  vars["--space-control-padding"] = `${s.control.padding}px`;
  vars["--space-panel-padding"] = `${s.panel.padding}px`;
  vars["--space-section-gap"] = `${s.section.gap}px`;
  for (const [name, value] of Object.entries(tokens.radius)) vars[`--radius-${name}`] = `${value}px`;
  for (const [name, list] of Object.entries(tokens.shadow)) vars[`--shadow-${name}`] = cssShadow(list);
  for (const [name, ms] of Object.entries(tokens.motion.duration)) vars[`--motion-duration-${name}`] = `${ms}ms`;
  for (const [name, curve] of Object.entries(tokens.motion.easing)) vars[`--motion-easing-${name}`] = `cubic-bezier(${curve.join(", ")})`;
  vars["--scheme"] = tokens.scheme;
  return vars;
}

export function renderCss(tokens: Tokens, selector = ":root"): string {
  if (typeof selector !== "string" || selector.trim() === "" || /[{}]/.test(selector)) throw new TypeError(`not a selector: ${selector}`);
  const declarations = Object.entries(cssVariables(tokens)).map(([name, value]) => `  ${name}: ${value};`);
  const block = (lines: string[]) => [`  ${selector} {`, ...lines.map((line) => `  ${line}`), "  }"];
  return [
    `${selector} {`, `  color-scheme: ${tokens.scheme};`, ...declarations, "}",
    "@media (width < 600px) {",
    ...block(STEPS.map((step) => `  --type-${kebab(step)}-size: var(--type-${kebab(step)}-size-compact) !important;`)),
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    ...block(["short", "medium", "long"].map((name) => `  --motion-duration-${name}: 0ms !important;`)),
    "}",
    "",
  ].join("\n");
}

// The variables applyTokens last set on each element, so a later look removes those it does not set.
const applied = new WeakMap<StyleTarget, string[]>();

export function applyTokens(tokens: Tokens, element: StyleTarget): void {
  const vars = cssVariables(tokens);
  for (const name of applied.get(element) ?? []) if (!Object.hasOwn(vars, name)) element.style.removeProperty(name);
  element.style.setProperty("color-scheme", tokens.scheme);
  for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, value);
  applied.set(element, Object.keys(vars));
}

export function tailwindPreset(): TailwindPreset {
  const named = (names: string[], value: (name: string) => string) => Object.fromEntries(names.map((name) => [name, value(name)]));
  const fontSize = Object.fromEntries(STEPS.map((step) => {
    const v = `--type-${kebab(step)}`;
    return [kebab(step), [`var(${v}-size)`, { lineHeight: `var(${v}-line-height)`, fontWeight: `var(${v}-weight)`, letterSpacing: `var(${v}-letter-spacing)` }]];
  }));
  const radius = (name: string) => `var(--radius-${name})`;
  const shadow = (name: string) => `var(--shadow-${name})`;
  return {
    theme: {
      extend: {
        colors: named(ROLES.map((path) => kebab(path.replace(".", "-"))), (name) => `rgb(var(--colour-${name}-rgb) / <alpha-value>)`),
        fontFamily: { heading: "var(--font-heading)", body: "var(--font-body)" },
        fontSize,
        spacing: named(["inline-gap", "control-gap", "control-padding", "panel-padding", "section-gap"], (name) => `var(--space-${name})`),
        borderRadius: { ...named(["tag", "control", "panel", "pill"], radius), sm: radius("tag"), md: radius("control"), lg: radius("panel"), full: radius("pill") },
        boxShadow: { ...named(["raised", "floating", "overlay"], shadow), sm: shadow("raised"), md: shadow("floating"), lg: shadow("overlay") },
        transitionDuration: named(["short", "medium", "long"], (name) => `var(--motion-duration-${name})`),
        transitionTimingFunction: named(["standard", "enter", "exit"], (name) => `var(--motion-easing-${name})`),
      },
    },
  };
}

// ---- Fonts ----

function platformFiles(tokens: Tokens, platform: Platform): [FontRecord, FontFile][] {
  if (platform !== "web" && platform !== "apple" && platform !== "android") throw new TypeError(`not a platform: ${platform}`);
  return tokens.fonts.flatMap((record) => record.files
    .filter((file) => file.platforms.includes(platform) && (platform === "web" || file.format !== "woff2"))
    .map((file): [FontRecord, FontFile] => [record, file]));
}

// Each host's font records; slot is the folder the component is installed in, which the generated copy reads with componentSlot.
export function fontFiles(tokens: Tokens, platform: Platform, slot = "theme"): FontAsset[] {
  if (!/^[a-z][a-z0-9-]*$/.test(slot)) throw new TypeError(`not a slot: ${slot}`);
  const destination = (installed: string) => platform === "web" ? `theme-${installed}` : installed;
  return platformFiles(tokens, platform).map(([record, file]) => ({
    source: `components/${slot}/${file.installed}`,
    destination: destination(file.installed),
    digest: file.sha256,
    licence: {
      source: `components/${slot}/${record.licence.installed}`,
      destination: destination(record.licence.installed),
      digest: record.licence.sha256,
    },
  }));
}

export function fontFaceRules(tokens: Tokens, base = "./"): string {
  if (typeof base !== "string" || !base.endsWith("/") || /["'\\\s]/.test(base)) throw new TypeError(`not a base ending in /: ${base}`);
  return platformFiles(tokens, "web").map(([record, file]) => {
    const weight = file.weight.min === file.weight.max ? `${file.weight.min}` : `${file.weight.min} ${file.weight.max}`;
    return [
      "@font-face {",
      `  font-family: "${record.family}";`,
      `  src: url("${base}theme-${file.installed}") format("${file.format}");`,
      `  font-weight: ${weight};`,
      `  font-style: ${file.style};`,
      "  font-display: swap;",
      "}",
      "",
    ].join("\n");
  }).join("");
}

// ---- Host views ----

export function colourTable(tokens: Tokens): ColourTable {
  const base = tokens.colour.surface.base;
  const camel = (path: string) => path.replace(/\.(.)/, (_, letter: string) => letter.toUpperCase());
  return Object.fromEntries(ROLES.map((path) => [camel(path), colourOver(roleOf(tokens.colour, path), base)])) as ColourTable;
}

export function shellAppearance(tokens: Tokens): ShellAppearance {
  const c = tokens.colour;
  return { scheme: tokens.scheme, tint: c.action.primary, background: c.surface.base, foreground: colourOver(c.text.primary, c.surface.base) };
}

// Material's background is the base and its surface the panel drawn over it; every other colour is drawn over the
// panel (the raised colour, borders, the error colour), and each "on" colour over the colour it sits on.
export function shellPalette(tokens: Tokens): ShellPalette {
  const c = tokens.colour;
  const background = colourOver(c.surface.base, c.surface.base);
  const surface = colourOver(c.surface.default, background);
  const raised = colourOver(c.surface.raised, surface);
  const primary = colourOver(c.action.primary, surface);
  const onPrimary = colourOver(c.action.onPrimary, primary);
  const secondary = colourOver(c.action.primaryHover, surface);
  const outline = colourOver(c.text.muted, surface);
  const outlineVariant = colourOver(c.border.default, surface);
  const error = colourOver(c.status.error, surface);
  const number = (colour: OpaqueColour) => 0xff000000 + parseInt(colour.slice(1), 16);
  return {
    dark: tokens.scheme === "dark",
    primary: number(primary),
    onPrimary: number(onPrimary),
    primaryContainer: number(raised),
    onPrimaryContainer: number(colourOver(c.text.primary, raised)),
    secondary: number(secondary),
    onSecondary: number(colourOver(c.action.onPrimary, secondary)),
    background: number(background),
    onBackground: number(colourOver(c.text.primary, background)),
    surface: number(surface),
    onSurface: number(colourOver(c.text.primary, surface)),
    surfaceVariant: number(raised),
    onSurfaceVariant: number(colourOver(c.text.secondary, raised)),
    surfaceContainer: number(surface),
    surfaceContainerHigh: number(raised),
    surfaceContainerHighest: number(raised),
    outline: number(outline),
    outlineVariant: number(outlineVariant),
    error: number(error),
    onError: number(moreReadable(WHITE, BLACK, error)),
  };
}

// ---- Validation (README 1.12) ----

type Schema = { readonly [keyword: string]: unknown };
type Path = (string | number)[];

const STRING = { type: "string" };
const matching = (pattern: string): Schema => ({ type: "string", pattern });
const closed = (properties: Record<string, Schema>, required?: string[]): Schema =>
  required ? { type: "object", properties, required, additionalProperties: false } : { type: "object", properties, additionalProperties: false };
const group = (members: Record<string, Schema>, required: string[]) => closed({ $description: STRING, ...members }, required);
const token = (type: string, value: Schema): Schema =>
  closed({ $type: { const: type }, $value: value, $description: STRING, $extensions: { type: "object" } }, ["$type", "$value"]);
const SAFE_PATH = matching("^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9._/-]*$");
const SHA256 = matching("^[0-9a-f]{64}$");
const FAMILY = matching("^-?[A-Za-z0-9][A-Za-z0-9 -]{0,63}$");
const WEIGHT = { type: "integer", minimum: 1, maximum: 1000 };
const COLOUR_VALUE = closed({
  colorSpace: { const: "srgb" },
  components: { type: "array", items: { type: "number", minimum: 0, maximum: 1 }, minItems: 3, maxItems: 3 },
  alpha: { type: "number", minimum: 0, maximum: 1 },
  hex: matching("^#[0-9a-f]{6}$"),
}, ["colorSpace", "components", "hex"]);
const OPAQUE_COLOUR_VALUE = { type: "object", allOf: [COLOUR_VALUE, { type: "object", properties: { alpha: { const: 1 } } }] };
const COLOUR = token("color", COLOUR_VALUE);
const OPAQUE = token("color", OPAQUE_COLOUR_VALUE);
const PX = closed({ value: { type: "number" }, unit: { const: "px" } }, ["value", "unit"]);
const POSITIVE_PX = closed({ value: { type: "number", minimum: 0 }, unit: { const: "px" } }, ["value", "unit"]);
const REM = closed({ value: { type: "number", exclusiveMinimum: 0 }, unit: { const: "rem" } }, ["value", "unit"]);
const DIMENSION = token("dimension", POSITIVE_PX);
const STACK = token("fontFamily", { type: "array", items: FAMILY, minItems: 1, maxItems: 8 });
const TYPOGRAPHY = closed({
  $type: { const: "typography" },
  $value: closed({
    fontFamily: { enum: ["{font.heading}", "{font.body}"] },
    fontSize: REM,
    fontWeight: WEIGHT,
    letterSpacing: PX,
    lineHeight: { type: "number", exclusiveMinimum: 0 },
  }, ["fontFamily", "fontSize", "fontWeight", "letterSpacing", "lineHeight"]),
  $description: STRING,
  $extensions: { type: "object", properties: { "com.clodhub.theme": closed({ compactFontSize: REM }) } },
}, ["$type", "$value"]);
const SHADOW = token("shadow", {
  type: "array",
  items: closed({ color: COLOUR_VALUE, offsetX: PX, offsetY: PX, blur: POSITIVE_PX, spread: PX, inset: { type: "boolean" } }, ["color", "offsetX", "offsetY", "blur", "spread"]),
  minItems: 1,
});
const DURATION = token("duration", closed({ value: { type: "number", minimum: 0 }, unit: { enum: ["ms", "s"] } }, ["value", "unit"]));
const UNIT = { type: "number", minimum: 0, maximum: 1 };
const CUBIC_BEZIER = token("cubicBezier", { type: "array", prefixItems: [UNIT, { type: "number" }, UNIT, { type: "number" }], items: false, minItems: 4 });
const FONT_FILE = {
  type: "object",
  properties: {
    packaged: SAFE_PATH,
    installed: matching("^fonts/[a-z0-9-]+/[A-Za-z0-9._-]+\\.(ttf|otf|woff2)$"),
    format: { enum: ["truetype", "opentype", "woff2"] },
    sha256: SHA256,
    postScriptName: matching("^[A-Za-z0-9-]{1,63}$"),
    style: { enum: ["normal", "italic"] },
    weight: closed({ min: WEIGHT, max: WEIGHT }, ["min", "max"]),
    axes: { type: "array", items: closed({ tag: matching("^[A-Za-z0-9]{4}$"), min: { type: "number" }, max: { type: "number" }, default: { type: "number" } }, ["tag", "min", "max", "default"]), minItems: 1 },
    platforms: { type: "array", items: { enum: ["web", "apple", "android"] }, minItems: 1, uniqueItems: true },
  },
  required: ["packaged", "installed", "format", "sha256", "postScriptName", "style", "weight", "platforms"],
  additionalProperties: false,
  if: { type: "object", properties: { format: { const: "woff2" } }, required: ["format"] },
  then: { type: "object", properties: { platforms: { type: "array", items: { const: "web" } } } },
};
const FONT_RECORD = closed({
  family: FAMILY,
  files: { type: "array", items: FONT_FILE, minItems: 1 },
  fallbacks: { type: "array", items: FAMILY, minItems: 1 },
  licence: closed({
    spdx: matching("^[A-Za-z0-9.+-]+$"),
    packaged: SAFE_PATH,
    installed: matching("^fonts/[a-z0-9-]+/[A-Za-z0-9_-][A-Za-z0-9._-]*\\.(txt|md)$"),
    notice: SAFE_PATH,
    sha256: SHA256,
    copyright: { type: "string", minLength: 1 },
    reservedNames: { type: "array", items: { type: "string", minLength: 1 } },
  }, ["spdx", "packaged", "installed", "notice", "sha256", "copyright", "reservedNames"]),
  source: closed({
    repository: { type: "string", format: "uri" },
    revision: { type: "string", minLength: 1 },
    path: { type: "string", minLength: 1 },
    purl: matching("^pkg:[a-z][a-z0-9.+-]*/"),
  }, ["repository", "revision", "path", "purl"]),
}, ["family", "files", "fallbacks", "licence", "source"]);

const frozen = <T>(value: T): T => {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const member of Object.values(value)) frozen(member);
  }
  return value;
};

// theme.tokens.schema.json with its references written out and its descriptions left out.
export const TOKEN_FILE_SHAPE: Schema = frozen(closed({
  $description: STRING,
  colour: closed({
    $description: STRING,
    surface: group({ base: OPAQUE, default: COLOUR, raised: COLOUR }, ["base", "default"]),
    text: group({ primary: COLOUR, secondary: COLOUR, muted: COLOUR }, ["primary", "muted"]),
    action: group({ primary: OPAQUE, onPrimary: OPAQUE, primaryHover: OPAQUE, primaryPressed: OPAQUE }, ["primary", "onPrimary"]),
    border: group({ default: COLOUR }, ["default"]),
    status: group({ error: COLOUR, success: COLOUR, warning: COLOUR, info: COLOUR }, ["error", "success", "warning"]),
    extra: { type: "object", properties: { $description: STRING }, patternProperties: { "^[a-z][A-Za-z0-9]{0,63}$": COLOUR }, additionalProperties: false },
  }, ["surface", "text", "action", "border", "status"]),
  font: group({ heading: STACK, body: STACK }, ["heading", "body"]),
  type: group(Object.fromEntries(STEPS.map((step) => [step, TYPOGRAPHY])), [...STEPS]),
  space: group({
    inline: group({ gap: DIMENSION }, ["gap"]),
    control: group({ gap: DIMENSION, padding: DIMENSION }, ["gap", "padding"]),
    panel: group({ padding: DIMENSION }, ["padding"]),
    section: group({ gap: DIMENSION }, ["gap"]),
  }, ["inline", "control", "panel", "section"]),
  radius: group({ tag: DIMENSION, control: DIMENSION, panel: DIMENSION, pill: DIMENSION }, ["tag", "control", "panel", "pill"]),
  shadow: group({ raised: SHADOW, floating: SHADOW, overlay: SHADOW }, ["raised", "floating", "overlay"]),
  motion: group({
    duration: group({ short: DURATION, medium: DURATION, long: DURATION }, ["short", "medium", "long"]),
    easing: group({ standard: CUBIC_BEZIER, enter: CUBIC_BEZIER, exit: CUBIC_BEZIER }, ["standard", "enter", "exit"]),
  }, ["duration", "easing"]),
  $extensions: {
    type: "object",
    properties: { "com.clodhub.theme": closed({ name: matching("^[a-z][a-z0-9-]{0,63}$"), scheme: { enum: ["dark", "light"] }, fonts: { type: "array", items: FONT_RECORD } }, ["name", "scheme", "fonts"]) },
    required: ["com.clodhub.theme"],
  },
}, ["colour", "font", "type", "space", "radius", "shadow", "motion", "$extensions"]));

const TYPE_NAMES: Record<string, string> = {
  string: "text", number: "a number", integer: "a whole number", boolean: "true or false", object: "an object", array: "a list",
};
const URI = /^[A-Za-z][A-Za-z0-9+.-]*:(?:[A-Za-z0-9._~!$&'()*+,;=:@/?-]|%[0-9A-Fa-f]{2})*(?:#(?:[A-Za-z0-9._~!$&'()*+,;=:@/?-]|%[0-9A-Fa-f]{2})*)?$/;
const patterns = new Map<string, RegExp>();
const regex = (pattern: string) => patterns.get(pattern) ?? patterns.set(pattern, new RegExp(pattern, "u")).get(pattern)!;
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((item, i) => same(item, b[i]));
  if (!isObject(a) || !isObject(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && same(a[key], b[key]));
}

function hasType(value: unknown, type: string): boolean {
  switch (type) {
    case "string": return typeof value === "string";
    case "number": return typeof value === "number" && Number.isFinite(value);
    case "integer": return typeof value === "number" && Number.isInteger(value);
    case "boolean": return typeof value === "boolean";
    case "object": return isObject(value);
    case "array": return Array.isArray(value);
    default: return false;
  }
}

function showPath(path: Path): string {
  if (path.length === 0) return "the token file";
  let shown = "";
  for (const key of path) {
    if (typeof key === "number") shown += `[${key}]`;
    else if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)) shown += shown === "" ? key : `.${key}`;
    else shown += `[${JSON.stringify(key)}]`;
  }
  return shown;
}

// The JSON Schema 2020-12 keywords TOKEN_FILE_SHAPE uses. With out null it only answers whether the value fits.
function fits(schema: Schema, value: unknown, path: Path, out: string[] | null): boolean {
  let ok = true;
  const fail = (at: Path, message: string) => {
    ok = false;
    out?.push(`Rule 1: ${showPath(at)} ${message}`);
  };
  const s = schema as Record<string, any>;
  if (s.type !== undefined && !hasType(value, s.type)) {
    fail(path, `must be ${TYPE_NAMES[s.type]}`);
    return false;
  }
  if ("const" in s && !same(value, s.const)) fail(path, `must be ${JSON.stringify(s.const)}`);
  if (s.enum && !s.enum.some((option: unknown) => same(value, option))) fail(path, `must be one of ${s.enum.map((o: unknown) => JSON.stringify(o)).join(", ")}`);
  if (typeof value === "string") {
    if (s.pattern !== undefined && !regex(s.pattern).test(value)) fail(path, `does not match ${s.pattern}`);
    if (s.format === "uri" && !URI.test(value)) fail(path, "must be a URI");
    if (s.minLength !== undefined && [...value].length < s.minLength) fail(path, `must have at least ${s.minLength} character${s.minLength === 1 ? "" : "s"}`);
  }
  if (typeof value === "number") {
    if (s.minimum !== undefined && !(value >= s.minimum)) fail(path, `must be at least ${s.minimum}`);
    if (s.maximum !== undefined && !(value <= s.maximum)) fail(path, `must be at most ${s.maximum}`);
    if (s.exclusiveMinimum !== undefined && !(value > s.exclusiveMinimum)) fail(path, `must be above ${s.exclusiveMinimum}`);
  }
  if (Array.isArray(value)) {
    if (s.minItems !== undefined && value.length < s.minItems) fail(path, `must have at least ${s.minItems} item${s.minItems === 1 ? "" : "s"}`);
    if (s.maxItems !== undefined && value.length > s.maxItems) fail(path, `must have at most ${s.maxItems} items`);
    if (s.uniqueItems && value.some((item, i) => value.slice(0, i).some((earlier) => same(earlier, item)))) fail(path, "must not repeat an item");
    const prefix: Schema[] = s.prefixItems ?? [];
    prefix.forEach((itemSchema, i) => { if (i < value.length && !fits(itemSchema, value[i], [...path, i], out)) ok = false; });
    if (s.items === false && value.length > prefix.length) fail(path, `must have at most ${prefix.length} items`);
    else if (isObject(s.items)) for (let i = prefix.length; i < value.length; i++) if (!fits(s.items, value[i], [...path, i], out)) ok = false;
  }
  if (isObject(value)) {
    for (const key of s.required ?? []) if (!Object.hasOwn(value, key)) fail([...path, key], "is missing");
    for (const [key, item] of Object.entries(value)) {
      let known = false;
      if (s.properties && Object.hasOwn(s.properties, key)) {
        known = true;
        if (!fits(s.properties[key], item, [...path, key], out)) ok = false;
      }
      for (const [pattern, itemSchema] of Object.entries((s.patternProperties ?? {}) as Record<string, Schema>)) {
        if (!regex(pattern).test(key)) continue;
        known = true;
        if (!fits(itemSchema, item, [...path, key], out)) ok = false;
      }
      if (!known && s.additionalProperties === false) fail([...path, key], "is not allowed");
    }
  }
  for (const part of s.allOf ?? []) if (!fits(part, value, path, out)) ok = false;
  if (s.if !== undefined && fits(s.if, value, path, null) && s.then !== undefined && !fits(s.then, value, path, out)) ok = false;
  return ok;
}

const dirname = (path: string) => path.slice(0, path.lastIndexOf("/") + 1);
const list = (names: string[]) => names.length === 0 ? "nothing" : names.join(", ");

// Rules 2 to 8 of README 1.12, for a file of the right shape.
function ruleProblems(file: TokenFile): string[] {
  const problems: string[] = [];
  const problem = (rule: number, sentence: string) => problems.push(`Rule ${rule}: ${sentence}`);

  // 2: components agree with hex to within half of 1/255.
  const agree = (where: string, value: ColourValue) => {
    const bytes = parseColour(value.hex);
    const off = [bytes.r, bytes.g, bytes.b].some((byte, i) => Math.abs(value.components[i] * 255 - byte) > 0.5);
    if (off) problem(2, `${where} has components ${value.components.join(", ")}, which disagree with ${value.hex} by more than half of 1/255`);
  };
  for (const [groupName, members] of Object.entries(file.colour)) {
    if (!isObject(members)) continue;
    for (const [name, member] of Object.entries(members)) if (isObject(member)) agree(`colour.${groupName}.${name}`, (member as unknown as ColourToken).$value);
  }
  for (const name of ["raised", "floating", "overlay"] as const) file.shadow[name].$value.forEach((s, i) => agree(`shadow.${name}[${i}].color`, s.color));

  // 3: stacks end with a generic family; a packaged family is the first name of its stack.
  const fonts = file.$extensions["com.clodhub.theme"].fonts;
  const stacks: [FontRole, string[]][] = [["heading", file.font.heading.$value], ["body", file.font.body.$value]];
  for (const [role, stack] of stacks) {
    const last = stack[stack.length - 1];
    if (!GENERIC_FAMILIES.has(last)) problem(3, `font.${role} ends with ${last}, which is not a generic family`);
    for (const record of fonts) if (stack.indexOf(record.family) > 0) problem(3, `${record.family} is packaged but is not the first name of font.${role}`);
  }

  // 4: font records against the stacks, platforms, folders and weight ranges.
  for (const record of fonts) {
    const naming = stacks.filter(([, stack]) => stack.includes(record.family));
    if (naming.length === 0) problem(4, `the font record ${record.family} is in no stack`);
    for (const [role, stack] of naming) {
      const after = stack.slice(stack.indexOf(record.family) + 1);
      if (!same(after, record.fallbacks)) problem(4, `the font record ${record.family} has the fallbacks ${list(record.fallbacks)}, but font.${role} has ${list(after)} after it`);
    }
    const native = (platform: Platform) => record.files.some((f) => f.platforms.includes(platform) && f.format !== "woff2");
    if (!native("apple")) problem(4, `${record.family} has no TrueType or OpenType file for Apple`);
    if (!native("android")) problem(4, `${record.family} has no TrueType or OpenType file for Android`);
    if (!record.files.some((f) => f.platforms.includes("web"))) problem(4, `${record.family} has no file for the web`);
    for (const f of record.files) {
      for (const where of ["packaged", "installed"] as const) {
        if (dirname(f[where]) !== dirname(record.licence[where])) problem(4, `${record.family}'s ${where} file ${f[where]} is not in its licence's folder ${dirname(record.licence[where])}`);
      }
      const axis = f.axes?.find((a) => a.tag === "wght");
      if (axis && (f.weight.min !== axis.min || f.weight.max !== axis.max)) {
        problem(4, `${record.family}'s file ${f.installed} covers weights ${f.weight.min} to ${f.weight.max}, but its wght axis runs from ${axis.min} to ${axis.max}`);
      }
      if (!axis && f.weight.min !== f.weight.max) problem(4, `${record.family}'s file ${f.installed} has no wght axis but covers weights ${f.weight.min} to ${f.weight.max}`);
    }
  }

  // 5: each step's weight lies in a file of its family, when that family is packaged.
  for (const step of STEPS) {
    const v = file.type[step].$value;
    const family = file.font[v.fontFamily === "{font.heading}" ? "heading" : "body"].$value[0];
    const record = fonts.find((r) => r.family === family);
    if (record && !record.files.some((f) => f.weight.min <= v.fontWeight && v.fontWeight <= f.weight.max)) {
      problem(5, `type.${step} has the weight ${v.fontWeight}, which no file of ${family} covers`);
    }
  }

  // 6: sizes do not grow from display to subheading, nor from bodyLarge to caption; no compact size exceeds its size.
  const steps = Object.fromEntries(STEPS.map((step) => [step, typeStep(file.type[step])]));
  for (const run of [["display", "title", "heading", "subheading"], ["bodyLarge", "body", "bodySmall", "caption"]]) {
    for (let i = 1; i < run.length; i++) {
      const before = steps[run[i - 1]], after = steps[run[i]];
      if (after.size > before.size) problem(6, `type.${run[i]} (${after.size}rem) is larger than type.${run[i - 1]} (${before.size}rem)`);
      if (after.compactSize > before.compactSize) {
        problem(6, `the compact size of type.${run[i]} (${after.compactSize}rem) is larger than that of type.${run[i - 1]} (${before.compactSize}rem)`);
      }
    }
  }
  for (const step of STEPS) {
    if (steps[step].compactSize > steps[step].size) problem(6, `the compact size of type.${step} (${steps[step].compactSize}rem) exceeds its size (${steps[step].size}rem)`);
  }

  // 7: the base is darker than its primary text on a dark look, lighter on a light one.
  const ext = file.$extensions["com.clodhub.theme"];
  const base = tokenColour(file.colour.surface.base.$value);
  const textOnBase = colourOver(tokenColour(file.colour.text.primary.$value), base);
  const baseLight = luminance(parseColour(base)), textLight = luminance(parseColour(textOnBase));
  if (ext.scheme === "dark" && !(baseLight < textLight)) problem(7, `a dark look needs a base darker than its primary text, but ${base} is not darker than ${textOnBase}`);
  if (ext.scheme === "light" && !(baseLight > textLight)) problem(7, `a light look needs a base lighter than its primary text, but ${base} is not lighter than ${textOnBase}`);

  // 8: readable text and rendered control outlines meet their contrast minima.
  const { colour, derived } = resolveColours(file, null);
  const mark = (path: string) => derived.includes(path) ? `${path} (derived)` : path;
  for (const pair of pairsOf(colour)) {
    if (!pair.passes) problem(8, `${mark(pair.foreground)} on ${mark(pair.background)}: ${floor2(pair.ratio)} below ${pair.minimum}`);
  }
  const panel = colourOver(colour.surface.default, colour.surface.base);
  const raised = colourOver(colour.surface.raised, panel);
  const outline = colourOver(colour.text.muted, panel);
  for (const [path, ground] of [
    ["surface.base", colour.surface.base], ["surface.default", panel], ["surface.raised", raised],
  ] as const) {
    const ratio = contrastRatio(outline, ground);
    if (ratio < 3) problem(8, `shellPalette.outline on ${mark(`colour.${path}`).slice("colour.".length)}: ${floor2(ratio)} below 3`);
  }
  return problems;
}

// The problems with a token file, one sentence each, naming its rule of README 1.12; empty for a usable file.
export function validateTokenFile(file: unknown): string[] {
  const shape: string[] = [];
  if (!fits(TOKEN_FILE_SHAPE, file, [], shape)) return shape;
  return ruleProblems(file as TokenFile);
}
