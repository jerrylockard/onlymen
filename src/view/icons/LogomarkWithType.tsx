import {
  type ColorValue,
  type StyleProp,
  View,
  type ViewStyle,
} from 'react-native'

import {Logo} from '#/view/icons/Logo'
import {Logotype} from '#/view/icons/Logotype'
import {atoms as a} from '#/alf'

/**
 * The crowned OM followed by the "OnlyMen" word, about as wide as `width`.
 */
export function LogomarkWithType({
  fill,
  width = 32,
  style,
}: {
  fill?: ColorValue
  width?: number | string
  style?: StyleProp<ViewStyle>
}) {
  const size = parseInt(`${width}`, 10) || 32
  const markHeight = size * 0.27

  return (
    <View style={[a.flex_row, a.align_center, {gap: size * 0.04}, style]}>
      <Logo allowVariants={false} width={markHeight} />
      <Logotype fill={fill} width={size * 0.7} />
    </View>
  )
}
