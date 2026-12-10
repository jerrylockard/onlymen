/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['variant', ['&:is(.dark *):not(:is(.dark .light *))']],
  theme: {
    extend: {
      /*
       * OnlyMen colors, copied by hand from the app palette in
       * src/alf/themes.ts. brandText is the darker gold that stays readable
       * on white, brandOn is the text color on solid gold.
       */
      colors: {
        brand: '#C9A65E',
        brandText: '#916F2B',
        brandOn: '#090908',
        brandHover: '#FCF9F3',
        brandHoverDark: '#1B1818',
        brandLighten: '#D1B275',
        textLight: '#4C4543',
        textDimmed: '#B2AAA9',
        textNeutral: '#847875',
        dimmedBgLighten: '#2F2527',
        dimmedBg: '#1E1819',
        dimmedBgDarken: '#171314',
      },
    },
  },
  plugins: [],
}
