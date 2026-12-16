package com.clodhub.theme

data class ThemeShellPalette(
    val dark: Boolean,
    val primary: Long,
    val onPrimary: Long,
    val primaryContainer: Long,
    val onPrimaryContainer: Long,
    val secondary: Long,
    val onSecondary: Long,
    val background: Long,
    val onBackground: Long,
    val surface: Long,
    val onSurface: Long,
    val surfaceVariant: Long,
    val onSurfaceVariant: Long,
    val surfaceContainer: Long,
    val surfaceContainerHigh: Long,
    val surfaceContainerHighest: Long,
    val outline: Long,
    val outlineVariant: Long,
    val error: Long,
    val onError: Long,
)

fun ThemeTokens.shellPalette(): ThemeShellPalette {
    val base = colour.surface.base
    val panel = colourOver(colour.surface.default, base)
    val raised = colourOver(colour.surface.raised, panel)
    val error = colourOver(colour.status.error, panel)
    val outline = colourOver(colour.text.muted, panel)
    val outlineVariant = colourOver(colour.border.default, panel)
    return ThemeShellPalette(
        dark = scheme == "dark",
        primary = colour.action.primary,
        onPrimary = colourOver(colour.action.onPrimary, colour.action.primary),
        primaryContainer = raised,
        onPrimaryContainer = colourOver(colour.text.primary, raised),
        secondary = colour.action.primaryHover,
        onSecondary = colourOver(colour.action.onPrimary, colour.action.primaryHover),
        background = base,
        onBackground = colourOver(colour.text.primary, base),
        surface = panel,
        onSurface = colourOver(colour.text.primary, panel),
        surfaceVariant = raised,
        onSurfaceVariant = colourOver(colour.text.secondary, raised),
        surfaceContainer = panel,
        surfaceContainerHigh = raised,
        surfaceContainerHighest = raised,
        outline = outline,
        outlineVariant = outlineVariant,
        error = error,
        onError = moreReadable(0xffffffffL, 0xff000000L, error),
    )
}
