import {type ColorValue, type StyleProp, type TextStyle} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'

/**
 * "OnlyMen" is about 4.43 times as wide as its font size in Inter Bold.
 */
const widthPerFontSize = 4.43

/**
 * The OnlyMen word logo. For now it is the name typed in the app font (Inter
 * Bold). To change the font or swap in drawn word art, see `docs/logo.md`.
 */
export function Logotype({
  fill,
  width = 64,
  style,
}: {
  fill?: ColorValue
  width?: number | string
  style?: StyleProp<TextStyle>
}) {
  const t = useTheme()
  const fontSize = (parseInt(`${width}`, 10) || 64) / widthPerFontSize

  return (
    <Text
      accessibilityRole="text"
      style={[
        a.font_bold,
        {
          fontSize,
          lineHeight: fontSize * 1.15,
          letterSpacing: 0,
          color: fill ?? t.atoms.text.color,
        },
        style,
      ]}>
      {'OnlyMen'}
    </Text>
  )
}
