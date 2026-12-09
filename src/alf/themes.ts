import {
  createThemes,
  DEFAULT_PALETTE,
  DEFAULT_SUBDUED_PALETTE,
  type Palette,
  type Theme,
} from '@bsky.app/alf'

/*
 * OnlyMen noir and gold palette. Gold and the near-black background were
 * sampled from the crest logo. The neutral (contrast) scale is a warm gray so
 * it sits well next to gold. Positive, negative, pink and yellow are left as
 * the library defaults.
 */
const GOLD = {
  primary_25: '#FCF9F3',
  primary_50: '#F8F1E3',
  primary_100: '#F0E4CC',
  primary_200: '#E5D3AE',
  primary_300: '#DAC190',
  primary_400: '#D1B275',
  primary_500: '#C9A65E',
  primary_600: '#916F2B',
  primary_700: '#775B22',
  primary_800: '#5D4619',
  primary_900: '#453411',
  primary_950: '#32250C',
  primary_975: '#211907',
}

export const ONLYMEN_PALETTE: Palette = {
  ...DEFAULT_PALETTE,
  contrast_0: '#FFFFFF',
  contrast_25: '#FAFAFA',
  contrast_50: '#F1EFEF',
  contrast_100: '#E2DFDF',
  contrast_200: '#CAC5C4',
  contrast_300: '#B2AAA9',
  contrast_400: '#9A908D',
  contrast_500: '#847875',
  contrast_600: '#645B59',
  contrast_700: '#4C4543',
  contrast_800: '#363130',
  contrast_900: '#262222',
  contrast_950: '#1B1818',
  contrast_975: '#121010',
  contrast_1000: '#090908',
  ...GOLD,
}

/**
 * Used for the "dim" theme: a wine-tinted charcoal instead of pure black.
 */
export const ONLYMEN_SUBDUED_PALETTE: Palette = {
  ...DEFAULT_SUBDUED_PALETTE,
  contrast_0: '#FFFFFF',
  contrast_25: '#FBF9FA',
  contrast_50: '#F4F1F1',
  contrast_100: '#E6E0E1',
  contrast_200: '#D2C6C8',
  contrast_300: '#BCA9AD',
  contrast_400: '#A38A8F',
  contrast_500: '#8C6E74',
  contrast_600: '#725A5F',
  contrast_700: '#5B484C',
  contrast_800: '#47383B',
  contrast_900: '#392D2F',
  contrast_950: '#2F2527',
  contrast_975: '#271E20',
  contrast_1000: '#1E1819',
  ...GOLD,
}

/**
 * Text and icon color for anything drawn on top of a solid gold
 * (`primary_500`) background. White on gold is too hard to read, so we use
 * near-black in every theme.
 */
export const ON_PRIMARY_COLOR = '#090908'

const BASE_THEMES = createThemes({
  defaultPalette: ONLYMEN_PALETTE,
  subduedPalette: ONLYMEN_SUBDUED_PALETTE,
})

/*
 * Gold 500 is too light to read as link text on a white background, so the
 * light theme uses a deeper gold for links. The gold scale also drops steeply
 * after 500 so that outline and subtle buttons, which use 600 for their text,
 * stay readable in light mode.
 */
const LIGHT_THEME: Theme = {
  ...BASE_THEMES.light,
  atoms: {
    ...BASE_THEMES.light.atoms,
    text_link: {color: GOLD.primary_600},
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
