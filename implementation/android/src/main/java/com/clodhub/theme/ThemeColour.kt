package com.clodhub.theme

import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min

data class ThemeReadablePair(
    val foreground: String,
    val background: String,
    val ratio: Double,
    val minimum: Double,
    val passes: Boolean,
)

sealed class ThemeError(val name: String, val code: Int) {
    data class InvalidColour(val value: String) : ThemeError("InvalidColour", 2)
    data class UnreadableTheme(val pairs: List<ThemeReadablePair>) : ThemeError("UnreadableTheme", 3)
}

class ThemeException(val error: ThemeError) : IllegalArgumentException(error.name)

private val settingWhitespace = "\u0009\u000a\u000b\u000c\u000d\u0020\u00a0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u2028\u2029\u202f\u205f\u3000\ufeff"

fun parseColour(hex: String): Long? {
    if (!Regex("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$").matches(hex)) return null
    val rgb = hex.substring(1, 7).toLong(16)
    val alpha = if (hex.length == 9) hex.substring(7).toLong(16) else 255
    return (alpha shl 24) or rgb
}

fun parseColourSetting(value: String?): Long? {
    if (value == null) return null
    if (value.isEmpty() || value == "none" || value == "{{primaryColour}}") return null
    var text = value.trim { it in settingWhitespace }
    if (text.startsWith("hex", ignoreCase = true) && text.length > 3 && text[3] in settingWhitespace) {
        text = text.substring(3).trim { it in settingWhitespace }
    } else {
        text = text.removePrefix("#")
    }
    if (text.length != 6) throw ThemeException(ThemeError.InvalidColour(value))
    return parseColour("#$text") ?: throw ThemeException(ThemeError.InvalidColour(value))
}

private fun channel(colour: Long, shift: Int): Double = ((colour shr shift) and 255).toDouble()

private fun colour(red: Double, green: Double, blue: Double): Long =
    (255L shl 24) or (floor(red + 0.5).toLong() shl 16) or
        (floor(green + 0.5).toLong() shl 8) or floor(blue + 0.5).toLong()

fun colourOver(foreground: Long, ground: Long): Long {
    require(channel(ground, 24) == 255.0)
    val alpha = channel(foreground, 24) / 255
    fun over(shift: Int) = channel(foreground, shift) * alpha + channel(ground, shift) * (1 - alpha)
    return colour(over(16), over(8), over(0))
}

fun colourMix(from: Long, to: Long, amount: Double): Long {
    require(amount.isFinite() && amount in 0.0..1.0)
    fun mix(shift: Int) = channel(from, shift) + (channel(to, shift) - channel(from, shift)) * amount
    return colour(mix(16), mix(8), mix(0))
}

private fun lightnessParts(value: Long): Triple<Double, Double, Double> {
    val red = channel(value, 16) / 255
    val green = channel(value, 8) / 255
    val blue = channel(value, 0) / 255
    val high = max(red, max(green, blue))
    val low = min(red, min(green, blue))
    val light = (low + high) / 2
    val difference = high - low
    val epsilon = 1.0 / 100000
    var hue = Double.NaN
    var saturation = 0.0
    if (difference != 0.0) {
        saturation = if (abs(light) <= epsilon || abs(1 - light) < epsilon) 0.0
            else (high - light) / min(light, 1 - light)
        hue = when (high) {
            red -> (green - blue) / difference + if (green < blue) 6 else 0
            green -> (blue - red) / difference + 2
            else -> (red - green) / difference + 4
        }
        hue = hue * 60
    }
    if (saturation < 0) { hue += 180; saturation = abs(saturation) }
    if (hue >= 360) hue -= 360
    if (saturation <= epsilon) { hue = Double.NaN; saturation = 0.0 }
    return Triple(hue, saturation * 100, light * 100)
}

private fun fromLightness(hue: Double, saturationPercent: Double, lightnessPercent: Double): Long {
    val saturation = saturationPercent / 100
    val lightness = lightnessPercent / 100
    fun channel(offset: Double): Double {
        val position = (offset + hue / 30) % 12
        val amplitude = saturation * min(lightness, 1 - lightness)
        return lightness - amplitude * max(-1.0, min(position - 3, min(9 - position, 1.0)))
    }
    return colour(channel(0.0) * 255, channel(8.0) * 255, channel(4.0) * 255)
}

fun withLightness(colour: Long, lightness: Double): Long {
    require(lightness.isFinite() && lightness in 0.0..1.0)
    val (hue, saturation) = lightnessParts(colour)
    return fromLightness(if (hue.isNaN()) 0.0 else hue, saturation, lightness * 100)
}

fun adjustLightness(colour: Long, delta: Double): Long {
    require(delta.isFinite() && delta in -1.0..1.0)
    val (hue, saturation, lightness) = lightnessParts(colour)
    return fromLightness(if (hue.isNaN()) 0.0 else hue, saturation, min(0.95, max(0.05, lightness / 100 + delta)) * 100)
}

fun contrastRatio(foreground: Long, ground: Long): Double {
    fun luminance(colour: Long): Double {
        val red = themeLinearValue(channel(colour, 16).toInt())
        val green = themeLinearValue(channel(colour, 8).toInt())
        val blue = themeLinearValue(channel(colour, 0).toInt())
        return (0.2126 * red + 0.7152 * green) + 0.0722 * blue
    }
    val first = luminance(colourOver(foreground, ground))
    val second = luminance(ground)
    return (max(first, second) + 0.05) / (min(first, second) + 0.05)
}

fun moreReadable(first: Long, second: Long, ground: Long): Long =
    if (contrastRatio(second, ground) > contrastRatio(first, ground)) second else first
