import {type FontVariant, type TextStyle} from 'react-native'

import {IS_ANDROID, IS_WEB} from '#/env'
import {type Device, device} from '#/storage'

export type MutableTextStyle = {-readonly [K in keyof TextStyle]: TextStyle[K]}

const WEB_FONT_FAMILIES = `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`

const factor = 0.0625 // 1 - (15/16)
const fontScaleMultipliers: Record<Device['fontScale'], number> = {
  '-2': 1 - factor * 1, // unused
  '-1': 1 - factor * 1,
  '0': 1, // default
  '1': 1 + factor * 1,
  '2': 1 + factor * 1, // unused
}

export function computeFontScaleMultiplier(scale: Device['fontScale']) {
  return fontScaleMultipliers[scale]
}

export function getFontScale() {
  return device.get(['fontScale']) ?? '0'
}

export function setFontScale(fontScale: Device['fontScale']) {
  device.set(['fontScale'], fontScale)
}

export function getFontFamily() {
  return device.get(['fontFamily']) || 'theme'
}

export function setFontFamily(fontFamily: Device['fontFamily']) {
  device.set(['fontFamily'], fontFamily)
}

/**
 * Text at least this big (the `text_2xl` atom) and at least semi-bold is
 * treated as a title and set in Cormorant Garamond. Everything else uses
 * Manrope.
 */
const HEADING_MIN_FONT_SIZE = 20.6
const HEADING_MIN_FONT_WEIGHT = 600

function getNumericFontWeight(fontWeight: TextStyle['fontWeight']) {
  if (fontWeight === 'bold') return 700
  if (fontWeight === 'normal' || fontWeight === undefined) return 400
  return Number(fontWeight) || 400
}

/**
 * Whether a text style is a big title that should use the heading font.
 * Pass `baseFontSize` when `style.fontSize` has already been scaled by the
 * user's font size setting, so the choice doesn't change with that setting.
 */
export function isHeadingStyle(
  style: TextStyle,
  baseFontSize: number | undefined = style.fontSize,
) {
  return (
    (baseFontSize ?? 0) >= HEADING_MIN_FONT_SIZE &&
    getNumericFontWeight(style.fontWeight) >= HEADING_MIN_FONT_WEIGHT
  )
}

/*
 * Inter is no longer bundled, but its files are still in assets/fonts/inter
 * if we need them.
 */
export function applyFonts(
  style: MutableTextStyle,
  fontFamily: 'system' | 'theme',
  {
    baseFontSize,
    allowHeading = true,
  }: {
    /**
     * The font size before the user's font scale was applied, if
     * `style.fontSize` is already scaled.
     */
    baseFontSize?: number
    /**
     * Set to false for text inputs, which should always use the body font.
     */
    allowHeading?: boolean
  } = {},
) {
  if (fontFamily === 'theme') {
    const heading = allowHeading && isHeadingStyle(style, baseFontSize)
    const weight = getNumericFontWeight(style.fontWeight)

    if (IS_ANDROID) {
      if (heading) {
        style.fontFamily =
          weight >= 700
            ? 'CormorantGaramond-Bold'
            : 'CormorantGaramond-SemiBold'

        if (style.fontStyle === 'italic') {
          style.fontFamily += 'Italic'
        }
      } else {
        /*
         * Manrope has no italic, so italic text shows upright on Android.
         */
        style.fontFamily =
          {
            400: 'Manrope-Regular',
            500: 'Manrope-Medium',
            600: 'Manrope-SemiBold',
            700: 'Manrope-Bold',
            800: 'Manrope-ExtraBold',
            900: 'Manrope-ExtraBold',
          }[weight] || 'Manrope-Regular'
      }

      /*
       * These are not supported on Android and actually break the styling.
       */
      delete style.fontWeight
      delete style.fontStyle
    } else if (heading) {
      style.fontFamily = 'CormorantGaramondVariable'

      if (style.fontStyle === 'italic') {
        style.fontFamily += 'Italic'
      }
    } else {
      /*
       * Manrope has no italic file. We leave `fontStyle: 'italic'` in place
       * so the platform can slant it where it supports that.
       */
      style.fontFamily = 'ManropeVariable'
    }

    if (IS_WEB) {
      // fallback families only supported on web
      style.fontFamily += heading
        ? `, Georgia, "Times New Roman", serif`
        : `, ${WEB_FONT_FAMILIES}`
    }

    /**
     * Disable contextual alternates and emoji overrides
     * {@link https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant}
     */
    if (IS_WEB) {
      style.fontVariant = (style.fontVariant || []).concat(
        'no-contextual',
        'unicode' as FontVariant, // web supports 'unicode' as a valid value for fontVariant
      )
    } else {
      style.fontVariant = (style.fontVariant || []).concat('no-contextual')
    }
  } else {
    // fallback families only supported on web
    if (IS_WEB) {
      style.fontFamily = style.fontFamily || WEB_FONT_FAMILIES
    }

    /**
     * Overridden to previous spacing for the `system` font option.
     * https://github.com/bluesky-social/social-app/commit/2419096e2409008b7d71fd6b8f8d0dd5b016e267
     */
    style.letterSpacing = 0.25
  }
}

/**
 * Here only for bundling purposes, not actually used.
 */
export {DO_NOT_USE} from '#/alf/util/unusedUseFonts'
