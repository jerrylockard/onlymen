import {type ImageStyle, type StyleProp} from 'react-native'
import {Image} from 'expo-image'

import {useLogoVariant} from '#/view/icons/useLogoVariant'

/**
 * The crowned OM image (`assets/om.png`) is 516 x 612. It is drawn so its
 * height matches the size callers ask for.
 */
const ratio = 516 / 612

/**
 * The OnlyMen crowned OM logo. Swap the art by replacing `assets/om.png` (see
 * `docs/logo.md`).
 */
export function Logo({
  allowVariants = true,
  width = 32,
  height,
  style,
}: {
  allowVariants?: boolean
  width?: number | string
  height?: number | string
  /** Ignored: the logo is a full-color image. Kept so callers don't break. */
  fill?: string
  style?: StyleProp<ImageStyle>
}) {
  const size = Math.min(
    parseInt(`${width}`, 10) || 32,
    height === undefined ? Infinity : parseInt(`${height}`, 10) || 32,
  )

  const logoVariant = useLogoVariant(allowVariants)

  if (logoVariant === 'kawaii') {
    return (
      <Image
        source={
          size > 100
            ? require('../../../assets/kawaii.png')
            : require('../../../assets/kawaii_smol.png')
        }
        accessibilityLabel="OnlyMen"
        accessibilityHint=""
        accessibilityIgnoresInvertColors
        style={[{height: size, aspectRatio: 1.4}]}
      />
    )
  }

  return (
    <Image
      source={require('../../../assets/om.png')}
      accessibilityLabel="OnlyMen"
      accessibilityHint=""
      accessibilityIgnoresInvertColors
      contentFit="contain"
      style={[{width: size * ratio, height: size}, style]}
    />
  )
}
