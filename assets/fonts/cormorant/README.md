**Rights holder: The Cormorant Project Authors.**

[Cormorant Garamond](https://github.com/CatharsisFonts/Cormorant) is a typeface by Christian Thalmann, licensed under the SIL Open Font License, Version 1.1.

```
Copyright 2015 the Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)
```

The full license text is in [`OFL.txt`](./OFL.txt) and must travel with these files.

These files are built from `CormorantGaramond[wght].ttf` and `CormorantGaramond-Italic[wght].ttf` in [google/fonts](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond):

- `CormorantGaramondVariable(-Italic).ttf` / `.woff2` - the variable fonts, with their name tables renamed to "Cormorant Garamond Variable" to match how the app loads Inter. Used on iOS and web.
- `CormorantGaramond-SemiBold(Italic).ttf`, `CormorantGaramond-Bold(Italic).ttf` - static weights cut from the variable fonts with fontTools. Used on Android.

The app uses Cormorant Garamond only for large, bold titles (see `src/alf/fonts.ts`).

**You may redistribute these files under the OFL.** They are separately licensed and are not covered by the app's [MIT license](../../../LICENSE). Keep [`OFL.txt`](./OFL.txt) with redistributed copies.

The bundled OFL does not designate a Reserved Font Name.
