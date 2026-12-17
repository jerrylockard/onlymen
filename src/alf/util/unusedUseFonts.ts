import {useFonts} from 'expo-font'

/*
 * IMPORTANT: This is unused. Expo statically extracts these fonts.
 *
 * All used fonts MUST be configured here. Unused fonts can be commented out.
 *
 * This is used for both web fonts and native fonts. The keys must match the
 * `fontFamily` names set in `applyFonts` (src/alf/fonts.ts).
 */
export function DO_NOT_USE() {
  return useFonts({
    ManropeVariable: require('../../../assets/fonts/manrope/ManropeVariable.woff2'),
    CormorantGaramondVariable: require('../../../assets/fonts/cormorant/CormorantGaramondVariable.woff2'),
    CormorantGaramondVariableItalic: require('../../../assets/fonts/cormorant/CormorantGaramondVariable-Italic.woff2'),
  })
}
