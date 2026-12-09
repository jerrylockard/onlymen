**The icons in [`ui/`](./ui/) are Phosphor Icons (MIT), with some replaced by OnlyMen's own designs.** They are copied here by `pnpm icons:apply` from [`branding/icons/`](../../branding/icons/README.md); edit them there, not here. The Phosphor license is in [`NOTICE.md`](../../NOTICE.md).

They replace the Central icon system by Iconists (David & Storm GbR), which Bluesky licenses for its own use only. Any right to use Central would have to come from Iconists.

The other folders here are covered elsewhere:

| Not covered here | Rights holder | See |
|---|---|---|
| `flags/` | @catamphetamine, MIT licensed | [`flags/README.md`](./flags/README.md) |
| `community/` | Third-party services | [`community/README.md`](./community/README.md) |
| `brands/` | Bluesky Social PBC, Apple Inc., and Google LLC | [`ASSETS.md`](../../ASSETS.md#3-bluesky-trademarks-and-brand-assets) and [`ASSETS.md`](../../ASSETS.md#5-third-party-trademarks) |
| Non-Central artwork in `custom/` | Its respective rights holder | [`ASSETS.md`](../../ASSETS.md) |

Adding or changing a UI icon? Put the SVG in `branding/icons/` (see its README) and run
`pnpm icons:apply`. Names in `ui/` must include their style tokens, for example
`ArrowTop_Stroke2_Corner0_Rounded.svg`; codegen rejects bare or incomplete names. If an icon came from
anywhere other than Phosphor or OnlyMen's own designs, add it to [`ASSETS.md`](../../ASSETS.md).
