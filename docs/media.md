# Media: find it, check it, credit it

Missing media never stops a build. The agent asks for the client's own media once in the intake message, then sources what the design needs, uses it and lists it so the client can keep or replace each item.

## Order of preference

1. **The business's own** photos, video, product shots and logo: from the user, their site or social profiles. Mark social images `TODO(client): confirm use`.
2. **Draft preview images, when nothing else fits.** If the client has no images, the agent may use the best-matching images found anywhere, web image search included, so the user can judge the design with real-looking pictures. Each one goes in `media/CREDITS.md` with status `DRAFT-REPLACE` and its source URL. They are for preview only: using unlicensed images on a live site can bring copyright claims against the client. The QA launch gate blocks going live while any `DRAFT-REPLACE` image remains; each is swapped for the client's own or a properly licensed image first.
3. **Free licensed sources** (below), art directed: cropped, graded and layered to the direction. This is the safe default for launch.
4. **Made for the business.** A hard-surface product the client sells can be modelled with text-to-cad from measurements taken from their photos, then rendered to stills, a poster frame and a turntable ([3d.md](3d.md#product-models-with-text-to-cad)). Never for food, people, plants or fabric.
5. **Generated** to the media plan, if a generation tool is already connected (image, video or 3D). Best results come from turning the business's own stills into short hero clips with an image-to-video model (for example Seedance or Kling on Higgsfield): their real product or place, now moving. Never generate people presented as staff or customers, fake products or fake places.
6. **No media:** a type-, colour- and motion-led design. Never an empty image box.

## Free sources an agent can use

| Need | Source | Licence and limits | How |
|---|---|---|---|
| Photos and video | Pexels | Free for commercial use; API asks for a "Photos provided by Pexels" link; 200 requests an hour | API with a free key |
| Photos | Unsplash | Free licence, but the API requires hotlinking with attribution and is meant for non-automated use | A person picks and downloads; the site hosts the file |
| Photos and video | Pixabay | Free, but no commercial use of images showing brands or trademarks | API or download |
| 3D models, HDRIs, textures | Poly Haven | CC0, no credit needed | Public API, glTF downloads |
| Low-poly 3D kits | Kenney, Quaternius | CC0, no credit needed | Download packs; playful brands only, recoloured to the palette ([3d.md](3d.md#free-3d-for-playful-categories)) |
| Original product models | text-to-cad `cad` (local, free) | Our own model, no licence issue | Hard-surface products measured from photos, exported as GLB ([3d.md](3d.md#product-models-with-text-to-cad)) |
| Licensed stand-in photos with credits | design-taste-frontend `photos.mjs search` and `credits` | Wikimedia Commons licences, credit lines written for you | Stand-in status, replace when the client sends their own |
| Integration and partner logos | design-taste-frontend `icons.mjs` | CC0 logo sets and simple-icons | Only for real integrations or partners |
| 3D models | Sketchfab | Use only CC0, CC BY or CC BY-SA models and credit them. Never NonCommercial or Editorial | Download API (free account) |
| Icons | Iconify | 289 sets in one API, each with its licence. Prefer MIT or Apache sets (Phosphor, Tabler, Hugeicons free, Remix). CC BY sets need a credit | `@iconify/react` or the API |
| Fonts | Fontshare | Free commercial use and self-hosting. No subsetting, converting or redistributing, so never commit the files to a public repo | Download official WOFF2, load with `next/font/local` |
| Fonts | Google Fonts | Open licences | `next/font/google` |
| Illustrations | unDraw | Free commercial use, but no automated downloading | A person downloads |

Never use on a live site: Pangram Pangram or Off-Type free trials (personal use only), stock showing identifiable people as endorsers, anything with other brands' logos and media taken from other websites. Draft preview images (order item 2) are the only exception, until launch.

## Preparing media

- Images: AVIF or WebP via `next/image`, correct `sizes`, reserved aspect ratio.
- Hero video: H.264 MP4 plus WebM, 1080p at most, muted, under 4 MB for a loop, with a poster image.
- 3D: glTF/GLB compressed with `gltf-transform` (Draco or Meshopt, KTX2 textures), under 2 to 3 MB. A poster render of the model shows before the canvas loads.
- Product cutouts: transparent PNG or WebP, same angle and light across the set.
- Cut-out video: never transparent WebM (Safari shows a black box); see [browsers.md](browsers.md).
- Every cropped image or video gets `data-focal` and `data-safe` ([viewport-fit.md](viewport-fit.md#focal-points-data-focal-and-data-safe)).

## Credits

Every asset goes in `media/CREDITS.md`: file, source URL, licence, credit line if needed and status `final`, `stand-in` or `DRAFT-REPLACE`. The handover lists every stand-in for the client to replace or approve and every `DRAFT-REPLACE` image that must be replaced before launch.
