package com.clodhub.theme

import kotlin.math.floor

data class ThemeSurfaces(val base: Long, val default: Long, val raised: Long)
data class ThemeTextColours(val primary: Long, val secondary: Long, val muted: Long)
data class ThemeActions(val primary: Long, val onPrimary: Long, val primaryHover: Long, val primaryPressed: Long)
data class ThemeBorders(val default: Long)
data class ThemeStatuses(val error: Long, val success: Long, val warning: Long, val info: Long)
data class ThemeColours(
    val surface: ThemeSurfaces,
    val text: ThemeTextColours,
    val action: ThemeActions,
    val border: ThemeBorders,
    val status: ThemeStatuses,
    val extra: Map<String, Long>,
) {
    internal fun value(path: String): Long = when (path) {
        "surface.base" -> surface.base
        "surface.default" -> surface.default
        "surface.raised" -> surface.raised
        "text.primary" -> text.primary
        "text.secondary" -> text.secondary
        "text.muted" -> text.muted
        "action.primary" -> action.primary
        "action.onPrimary" -> action.onPrimary
        "action.primaryHover" -> action.primaryHover
        "action.primaryPressed" -> action.primaryPressed
        "border.default" -> border.default
        "status.error" -> status.error
        "status.success" -> status.success
        "status.warning" -> status.warning
        "status.info" -> status.info
        else -> error("Unknown theme colour $path")
    }
}

data class ThemeFontStacks(val heading: List<String>, val body: List<String>)
enum class ThemeTypeStepName { display, title, heading, subheading, label, bodyLarge, body, bodySmall, caption }
data class ThemeTypeStep(
    val family: String,
    val size: Double,
    val compactSize: Double,
    val weight: Int,
    val lineHeight: Double,
    val letterSpacing: Float,
)
data class ThemeTypeScale(
    val display: ThemeTypeStep, val title: ThemeTypeStep, val heading: ThemeTypeStep,
    val subheading: ThemeTypeStep, val label: ThemeTypeStep, val bodyLarge: ThemeTypeStep,
    val body: ThemeTypeStep, val bodySmall: ThemeTypeStep, val caption: ThemeTypeStep,
) {
    operator fun get(name: ThemeTypeStepName): ThemeTypeStep = when (name) {
        ThemeTypeStepName.display -> display
        ThemeTypeStepName.title -> title
        ThemeTypeStepName.heading -> heading
        ThemeTypeStepName.subheading -> subheading
        ThemeTypeStepName.label -> label
        ThemeTypeStepName.bodyLarge -> bodyLarge
        ThemeTypeStepName.body -> body
        ThemeTypeStepName.bodySmall -> bodySmall
        ThemeTypeStepName.caption -> caption
    }
}

data class ThemeGap(val gap: Float)
data class ThemeControlSpace(val gap: Float, val padding: Float)
data class ThemePanelSpace(val padding: Float)
data class ThemeSpacing(val inline: ThemeGap, val control: ThemeControlSpace, val panel: ThemePanelSpace, val section: ThemeGap)
data class ThemeRadii(val tag: Float, val control: Float, val panel: Float, val pill: Float)
data class ThemeShadow(val colour: Long, val x: Float, val y: Float, val blur: Float, val spread: Float, val inset: Boolean)
data class ThemeShadows(val raised: List<ThemeShadow>, val floating: List<ThemeShadow>, val overlay: List<ThemeShadow>)
data class ThemeDurations(val short: Double, val medium: Double, val long: Double)
data class ThemeEasings(val standard: List<Double>, val enter: List<Double>, val exit: List<Double>)
data class ThemeMotion(val duration: ThemeDurations, val easing: ThemeEasings)
data class ThemeFontAxis(val tag: String, val min: Double, val max: Double, val default: Double)
data class ThemeFontWeightRange(val min: Int, val max: Int)
data class ThemeFontFile(
    val packaged: String, val installed: String, val format: String, val sha256: String,
    val postScriptName: String, val style: String, val weight: ThemeFontWeightRange,
    val axes: List<ThemeFontAxis>?, val platforms: List<String>,
)
data class ThemeFontLicence(
    val spdx: String, val packaged: String, val installed: String, val notice: String,
    val sha256: String, val copyright: String, val reservedNames: List<String>,
)
data class ThemeFontSource(val repository: String, val revision: String, val path: String, val purl: String)
data class ThemeFontRecord(
    val family: String, val fallbacks: List<String>, val files: List<ThemeFontFile>,
    val licence: ThemeFontLicence, val source: ThemeFontSource,
)

data class ThemeTokens(
    val name: String,
    val scheme: String,
    val colour: ThemeColours,
    val derived: List<String>,
    val font: ThemeFontStacks,
    val type: ThemeTypeScale,
    val space: ThemeSpacing,
    val radius: ThemeRadii,
    val shadow: ThemeShadows,
    val motion: ThemeMotion,
    val fonts: List<ThemeFontRecord>,
) {
    internal fun resolved(primaryColour: String?): ThemeTokens {
        val primary = parseColourSetting(primaryColour) ?: return this
        val direction = if (scheme == "dark") 1.0 else -1.0
        var actions = colour.action.copy(
            primary = primary,
            primaryHover = adjustLightness(primary, direction * 0.1),
            primaryPressed = adjustLightness(primary, direction * 0.2),
        )
        val additions = mutableListOf("colour.action.primaryHover", "colour.action.primaryPressed")
        val fills = listOf(actions.primary, actions.primaryHover, actions.primaryPressed)
        fun lowest(text: Long): Double = fills.minOf { contrastRatio(text, it) }
        if (lowest(actions.onPrimary) < 4.5) {
            val black = 0xff000000L; val white = 0xffffffffL
            actions = actions.copy(onPrimary = if (lowest(black) > lowest(white)) black else white)
            additions += "colour.action.onPrimary"
        }
        val info = if ("colour.status.info" in derived) primary else colour.status.info
        val result = copy(
            colour = colour.copy(action = actions, status = colour.status.copy(info = info)),
            derived = roles.map { "colour.$it" }.filter { it in derived || it in additions },
        )
        val failing = result.readablePairs().filter { !it.passes }
        if (failing.isNotEmpty()) throw ThemeException(ThemeError.UnreadableTheme(failing))
        return result
    }

    internal fun readablePairs(): List<ThemeReadablePair> {
        val base = colour.surface.base
        val panel = colourOver(colour.surface.default, base)
        val raised = colourOver(colour.surface.raised, panel)
        val grounds = mapOf(
            "surface.base" to base, "surface.default" to panel, "surface.raised" to raised,
            "action.primary" to colour.action.primary, "action.primaryHover" to colour.action.primaryHover,
            "action.primaryPressed" to colour.action.primaryPressed,
        )
        val text = listOf("text.primary", "text.secondary", "text.muted", "action.primary", "action.primaryHover", "action.primaryPressed")
        val status = listOf("status.error", "status.success", "status.warning", "status.info")
        val pairs = text.flatMap { foreground ->
            listOf("surface.base", "surface.default", "surface.raised").map { foreground to it }
        } + listOf("action.primary", "action.primaryHover", "action.primaryPressed").map { "action.onPrimary" to it } +
            status.flatMap { foreground -> listOf("surface.base", "surface.default").map { foreground to it } }
        return pairs.map { (foreground, background) ->
            val ratio = contrastRatio(colour.value(foreground), grounds.getValue(background))
            ThemeReadablePair("colour.$foreground", "colour.$background", floor(ratio * 100) / 100, 4.5, ratio >= 4.5)
        }
    }

    companion object {
        val current: ThemeTokens by lazy { resolved(ThemeInstalled.primaryColour) }

        fun resolved(primaryColour: String? = null): ThemeTokens = ThemeInstalled.base.resolved(primaryColour)

        private val roles = listOf(
            "surface.base", "surface.default", "surface.raised", "text.primary", "text.secondary", "text.muted",
            "action.primary", "action.onPrimary", "action.primaryHover", "action.primaryPressed", "border.default",
            "status.error", "status.success", "status.warning", "status.info",
        )
    }
}

fun extraColour(tokens: ThemeTokens, name: String): Long? = tokens.colour.extra[name]
