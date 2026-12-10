import {type ImageStyle, type StyleProp} from 'react-native'
import {Image} from 'expo-image'

import {useLogoVariant} from '#/view/icons/useLogoVariant'

/**
 * The wine tile (`assets/onlymen-tile.png`) is square, so it is drawn as a
 * square of the size callers ask for.
 */
const ratio = 1

/**
 * The OnlyMen logo: Dakota's wine tile with the crowned OM. Swap the art by
 * replacing `assets/onlymen-tile.png` (see `docs/logo.md`).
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
      source={require('../../../assets/onlymen-tile.png')}
      accessibilityLabel="OnlyMen"
      accessibilityHint=""
      accessibilityIgnoresInvertColors
      contentFit="contain"
      style={[{width: size * ratio, height: size}, style]}
    />
  )
}
