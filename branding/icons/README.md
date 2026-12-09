# OnlyMen icons

The app's icons are built from two layers by `pnpm icons:apply`:

1. `base/` – the stock icon set (Phosphor Icons, MIT), renamed to match the
   files in `assets/icons/`. Every icon has a base version.
2. `custom/` – OnlyMen's own designs. A custom file wins over the base file
   with the same name.

The script copies both layers into `assets/icons/` and then runs
`pnpm icons:generate`. Edit the files here, not the copies in `assets/icons/`.

## Adding a custom icon

1. Design it on a 24 × 24 frame as one flattened shape (in Figma: Object >
   Outline stroke, then Object > Flatten), in one color.
2. Save it in `C:\OnlyMen\brand\icons` (the `brand/icons` folder next to this
   repo) with the exact name of the icon it replaces, for example
   `Heart2_Stroke2_Corner0_Rounded.svg`.
3. Run `pnpm icons:apply`. It checks every design first; if any file has a
   wrong name or more than one shape, it says which and changes nothing.
   Use `pnpm icons:apply --from <folder>` to import from another folder.

The verified badges (`VerifiedCheck.svg`, `VerifierCheck.svg`) are marks, not
UI icons, so they may have more than one shape, for example a badge with a
check on top. In those files black means "use the app's color" and white
stays white.

To go back to the base icon, delete the file from both `C:\OnlyMen\brand\icons`
and `branding/icons/custom/`, then run `pnpm icons:apply` again.
