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
    'Manrope-Regular': require('../../../assets/fonts/manrope/Manrope-Regular.ttf'),
    'Manrope-Medium': require('../../../assets/fonts/manrope/Manrope-Medium.ttf'),
    'Manrope-SemiBold': require('../../../assets/fonts/manrope/Manrope-SemiBold.ttf'),
    'Manrope-Bold': require('../../../assets/fonts/manrope/Manrope-Bold.ttf'),
    'Manrope-ExtraBold': require('../../../assets/fonts/manrope/Manrope-ExtraBold.ttf'),
    'CormorantGaramond-SemiBold': require('../../../assets/fonts/cormorant/CormorantGaramond-SemiBold.ttf'),
    'CormorantGaramond-SemiBoldItalic': require('../../../assets/fonts/cormorant/CormorantGaramond-SemiBoldItalic.ttf'),
    'CormorantGaramond-Bold': require('../../../assets/fonts/cormorant/CormorantGaramond-Bold.ttf'),
    'CormorantGaramond-BoldItalic': require('../../../assets/fonts/cormorant/CormorantGaramond-BoldItalic.ttf'),
  })
}
