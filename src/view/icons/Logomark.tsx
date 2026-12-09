import {type ImageStyle, type StyleProp} from 'react-native'

import {Logo} from '#/view/icons/Logo'

/**
 * The OnlyMen crowned OM, without the fun variants. Same art as `Logo`.
 */
export function Logomark({
  width = 32,
  style,
}: {
  width?: number | string
  /** Ignored: the logo is a full-color image. */
  fill?: string
  style?: StyleProp<ImageStyle>
}) {
  return <Logo allowVariants={false} width={width} style={style} />
}
