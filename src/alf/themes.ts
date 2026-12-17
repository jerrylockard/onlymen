import {
  createThemes,
  DEFAULT_PALETTE,
  DEFAULT_SUBDUED_PALETTE,
  type Palette,
  type Theme,
} from '@bsky.app/alf'

/*
 * OnlyMen wine-noir palette.
 * Darks (dark theme): ink #070405, night #0F0809, surfaces #170D0F and
 * #231316, border #3B2427. Text: ivory #F4EAD7, muted #B3A493.
 * Golds: primary #D4AF6A, light #F3DCA0, deep #96702F.
 * Wine accents #4A0614 and #2B070E are used by the "dim" theme.
 *
 * ALF palettes are written light-first: contrast_0 is the light-mode
 * background and contrast_1000 is light-mode text. The dark theme flips the
 * scale, so contrast_1000 becomes its background and contrast_0 its text.
 * Positive, negative, pink and yellow are left as the library defaults.
 */
const GOLD = {
  primary_25: '#FDF9F0',
  primary_50: '#FAF1DD',
  primary_100: '#F8E9C4',
  primary_200: '#F5E2B2',
  primary_300: '#F3DCA0', // light gold
  primary_400: '#E3C584',
  primary_500: '#D4AF6A', // gold (primary)
  primary_600: '#B58F4C',
  primary_700: '#96702F', // deep gold
  primary_800: '#765724',
  primary_900: '#563F1A',
  primary_950: '#3D2C12',
  primary_975: '#24190A',
}

export const ONLYMEN_PALETTE: Palette = {
  ...DEFAULT_PALETTE,
  contrast_0: '#F4EAD7', // ivory
  contrast_25: '#F0E6D2',
  contrast_50: '#ECE1CC',
  contrast_100: '#E2D6C0',
  contrast_200: '#CFC2AD',
  contrast_300: '#B3A493', // muted
  contrast_400: '#8D7D6E',
  contrast_500: '#85746A',
  contrast_600: '#7D6B64',
  contrast_700: '#574543',
  contrast_800: '#3B2427', // border
  contrast_900: '#231316', // surface 2
  contrast_950: '#170D0F', // surface 1
  contrast_975: '#0F0809', // night
  contrast_1000: '#070405', // ink
  ...GOLD,
}

/**
 * Used for the "dim" theme: the same scale, but the darks lean into the
 * wine accents (#2B070E and #4A0614) instead of near-black.
 */
export const ONLYMEN_SUBDUED_PALETTE: Palette = {
  ...DEFAULT_SUBDUED_PALETTE,
  contrast_0: '#F4EAD7',
  contrast_25: '#F0E6D2',
  contrast_50: '#ECE1CC',
  contrast_100: '#E2D6C0',
  contrast_200: '#CFC2AD',
  contrast_300: '#B3A493',
  contrast_400: '#9C8A80',
  contrast_500: '#8C7670',
  contrast_600: '#86716B',
  contrast_700: '#6A4A4F',
  contrast_800: '#5A2A31',
  contrast_900: '#4A0614', // wine
  contrast_950: '#3A0A14',
  contrast_975: '#2B070E', // deep wine
  contrast_1000: '#1D0A0E',
  ...GOLD,
}

/**
 * Text and icon color for anything drawn on top of a solid gold
 * (`primary_500`) background. White on gold is too hard to read, so we use
 * ink in every theme.
 */
export const ON_PRIMARY_COLOR = '#070405'

const BASE_THEMES = createThemes({
  defaultPalette: ONLYMEN_PALETTE,
  subduedPalette: ONLYMEN_SUBDUED_PALETTE,
})

/*
 * Gold 500 and even deep gold (700) are too light to read as link text on the
 * ivory light-mode background, so the light theme uses gold 800 for links
 * (about 5.6 to 1 contrast).
 */
const LIGHT_THEME: Theme = {
  ...BASE_THEMES.light,
  atoms: {
    ...BASE_THEMES.light.atoms,
    text_link: {color: GOLD.primary_800},
  },
}

const DEFAULT_THEMES = {
  light: LIGHT_THEME,
  dark: BASE_THEMES.dark,
  dim: BASE_THEMES.dim,
}

export const themes = {
  lightPalette: DEFAULT_THEMES.light.palette,
  darkPalette: DEFAULT_THEMES.dark.palette,
  dimPalette: DEFAULT_THEMES.dim.palette,
  light: DEFAULT_THEMES.light,
  dark: DEFAULT_THEMES.dark,
  dim: DEFAULT_THEMES.dim,
}

/**
 * @deprecated use ALF and access palette from `useTheme()`
 */
export const lightPalette = DEFAULT_THEMES.light.palette
/**
 * @deprecated use ALF and access palette from `useTheme()`
 */
export const darkPalette = DEFAULT_THEMES.dark.palette
/**
 * @deprecated use ALF and access palette from `useTheme()`
 */
export const dimPalette = DEFAULT_THEMES.dim.palette
/**
 * @deprecated use ALF and access theme from `useTheme()`
 */
export const light = DEFAULT_THEMES.light
/**
 * @deprecated use ALF and access theme from `useTheme()`
 */
export const dark = DEFAULT_THEMES.dark
/**
 * @deprecated use ALF and access theme from `useTheme()`
 */
export const dim = DEFAULT_THEMES.dim
