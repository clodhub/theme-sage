package com.clodhub.theme

import android.content.res.AssetManager
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object ThemeFonts {
    fun fontFamily(role: String, assets: AssetManager): FontFamily {
        require(role == "heading" || role == "body")
        val tokens = ThemeTokens.current
        val stack = if (role == "heading") tokens.font.heading else tokens.font.body
        val record = tokens.fonts.firstOrNull { it.family == stack.first() }
        if (record == null) {
            return when (stack.last()) {
                "serif", "ui-serif" -> FontFamily.Serif
                "monospace", "ui-monospace" -> FontFamily.Monospace
                "cursive" -> FontFamily.Cursive
                else -> FontFamily.SansSerif
            }
        }
        val steps = ThemeTypeStepName.entries.map { tokens.type[it] }.filter { it.family == role }
        val fonts = record.files.filter { "android" in it.platforms }.flatMap { file ->
            val weights = (steps.map { it.weight } + (100..900 step 100) + file.weight.min + file.weight.max)
                .distinct().filter { it in file.weight.min..file.weight.max }.sorted()
            weights.map { weight ->
                val style = if (file.style == "italic") FontStyle.Italic else FontStyle.Normal
                val axes = file.axes.orEmpty().filter { it.tag != "wght" && it.tag != "ital" }
                    .map { FontVariation.Setting(it.tag, it.default.toFloat()) }
                Font(path = file.installed, assetManager = assets, weight = FontWeight(weight), style = style,
                    variationSettings = FontVariation.Settings(FontWeight(weight), style, *axes.toTypedArray()))
            }
        }.distinctBy { it.weight to it.style }
        check(fonts.isNotEmpty()) { "No Android font files for ${record.family}" }
        return FontFamily(fonts)
    }

    fun textStyle(step: ThemeTypeStepName, assets: AssetManager, compact: Boolean = false): TextStyle {
        val value = ThemeTokens.current.type[step]
        val size = (if (compact) value.compactSize else value.size) * 16
        return TextStyle(
            fontFamily = fontFamily(value.family, assets),
            fontSize = size.sp,
            fontWeight = FontWeight(value.weight),
            letterSpacing = value.letterSpacing.sp,
            lineHeight = (size * value.lineHeight).sp,
        )
    }

    @Composable
    fun style(step: ThemeTypeStepName): TextStyle {
        val assets = LocalContext.current.assets
        val density = LocalDensity.current
        val compact = with(density) { LocalWindowInfo.current.containerSize.width.toDp() < 600.dp }
        return remember(step, assets, compact) { textStyle(step, assets, compact) }
    }
}
