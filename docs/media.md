# Media: find it, check it, credit it

Missing media never stops a build. The agent sources what the design needs, checks the licence, uses it and lists it so the client can keep or replace each item.

## Order of preference

1. **The business's own** photos, video, product shots and logo: from the user, their site or social profiles. Mark social images `TODO(client): confirm use`.
2. **Generated** to the media plan, if a generation tool is connected (image, video or 3D). Best results come from turning the business's own stills into short hero clips with an image-to-video model (for example Seedance or Kling on Higgsfield): their real product or place, now moving. Never generate people presented as staff or customers, fake products or fake places.
3. **Free licensed sources** (below), art directed: cropped, graded and layered to the direction.
4. **No media:** a type-, colour- and motion-led design. Never an empty image box.

## Free sources an agent can use

| Need | Source | Licence and limits | How |
|---|---|---|---|
| Photos and video | Pexels | Free for commercial use; API asks for a "Photos provided by Pexels" link; 200 requests an hour | API with a free key |
| Photos | Unsplash | Free licence, but the API requires hotlinking with attribution and is meant for non-automated use | A person picks and downloads; the site hosts the file |
| Photos and video | Pixabay | Free, but no commercial use of images showing brands or trademarks | API or download |
| 3D models, HDRIs, textures | Poly Haven | CC0, no credit needed | Public API, glTF downloads |
| 3D models | Sketchfab | Use only CC0, CC BY or CC BY-SA models and credit them. Never NonCommercial or Editorial | Download API (free account) |
| Icons | Iconify | 289 sets in one API, each with its licence. Prefer MIT or Apache sets (Phosphor, Tabler, Hugeicons free, Remix). CC BY sets need a credit | `@iconify/react` or the API |
| Fonts | Fontshare | Free commercial use and self-hosting. No subsetting, converting or redistributing, so never commit the files to a public repo | Download official WOFF2, load with `next/font/local` |
| Fonts | Google Fonts | Open licences | `next/font/google` |
| Illustrations | unDraw | Free commercial use, but no automated downloading | A person downloads |

Never use: Pangram Pangram or Off-Type free trials on client sites (personal use only), stock showing identifiable people as endorsers, anything with other brands' logos, or media scraped from other websites.

## Preparing media

- Images: AVIF or WebP via `next/image`, correct `sizes`, reserved aspect ratio.
- Hero video: H.264 MP4 plus WebM, 1080p at most, muted, under 4 MB for a loop, with a poster image.
- 3D: glTF/GLB compressed with `gltf-transform` (Draco or Meshopt, KTX2 textures), under 2 to 3 MB.
- Product cutouts: transparent PNG or WebP, same angle and light across the set.

## Credits

Every asset goes in `media/CREDITS.md`: file, source URL, licence, credit line if needed and `stand-in` or `final`. The handover lists every stand-in for the client to replace or approve.
