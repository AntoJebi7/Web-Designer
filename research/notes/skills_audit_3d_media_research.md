# Skills audit: 3D, media, research and QA (Dec 2026)

Scope: every installed skill and plugin skill the playbook can call for 3D (three.js, R3F, CAD), media (images, video, voice), research (reverse engineering, aesthetics, listings) and QA (security, accessibility), read from disk on 2026-12-18. MCP-served skills that cannot be read from disk are listed at the end and marked "from description only".

Target stack for every verdict: Next.js App Router, Tailwind, GSAP with ScrollTrigger, Lenis, React Three Fiber with drei. The playbook builds marketing sites automatically, so every flow that stops to ask a person is flagged with how to bypass it.

Legend for "Asks or waits": **No** runs straight through; **Gate** stops for an answer and needs a pre-answer in the prompt; **Hard stop** refuses to continue without a person or a missing install.

---

## 1. Summary table

| Skill | Where it lives | What it is | Asks or waits | Cost or account | Verdict | Main slot |
|---|---|---|---|---|---|---|
| threejs-fundamentals | `~/.claude/skills` | Scene, camera, renderer, loop, cleanup reference | No | Free | Strong reference | 3D build |
| threejs-geometry | same | Shapes, buffers, instancing, points, lines | No | Free | Strong | 3D build |
| threejs-materials | same | Material choice and PBR tuning | No | Free | Strong | 3D look |
| threejs-lighting | same | Lights, shadows, HDR environment | No | Free | Strong | 3D look |
| threejs-textures | same | Colour space, KTX2, render targets | No | Free | Strong | 3D look |
| threejs-loaders | same | glTF with Draco, meshopt, KTX2, HDR | No | Free | Strong | 3D assets |
| threejs-asset-pipeline | same | gltf-transform CLI and gltfjsx | No | Free (npx) | Essential | 3D assets |
| threejs-animation | same | Mixer, clips, bones, morphs | No | Free | Strong | 3D motion |
| threejs-interaction | same | Raycasting, controls, drag | No | Free | Strong | 3D UX |
| threejs-shaders | same | GLSL and TSL shaders | No | Free | Strong | Hero effects |
| threejs-postprocessing | same | Bloom, DOF, AO, custom passes | No | Free | Strong | Hero finish |
| threejs-performance | same | Measure, draw calls, memory, stalls | No | Free | Essential | 3D QA |
| threejs-react-three-fiber | same | R3F 9.8 with React 19 and drei 10.7 | No | Free | Essential (our stack) | 3D build |
| cad (text-to-cad) | plugin cache `text-to-cad/0.11.30` | Parametric build123d models, GLB export, animations | No | Free (MIT, uv); telemetry on by default | Very good for product models | 3D product models |
| render (text-to-cad) | same | Blender (bpy) photoreal stills, turntables, films | No | Free; 260 to 430 MB first download; GPU helps | Very good | Product stills and video |
| implicits (text-to-cad) | same | SDF models in `.gsl` | **Hard stop on Windows** (no gsl build) | Free | Unusable here | None on this machine |
| engineering-drawing, fea, pcb, print3d, sendcutsend, robot-simulation | same | Manufacturing tools | No | Free | Off-topic for websites | Skip |
| reverse-engineer-anything | `~/.claude/skills` | Evidence-led parity study of a codebase, UI or API | Gate when a reference is missing or ambiguous | Free | Good, generic | Research |
| charles-extract-aesthetic | same | Extract a look, measure it, write STYLE.md, prove it in blind rounds | No by design (forbids waiting) | Heavy: hours of subagents in the full run | Excellent but costly | Research, art direction |
| bunshin | same | Whole-site multi-agent pipeline (genjutsu) | **Hard stop**: modules missing; asks twice | About 6M to 13M subagent tokens, 3 to 10 hours | Not runnable as installed | Build orchestration |
| mls-bridge-integration | same | Direct MLS feed via Bridge or RESO Web API, sync job, compliance | Gate: which MLS, who applies | MLS fees; broker must apply | Essential for real estate | Real estate data |
| charles-app-audit | same | Security, cost and legal audit with proof | **Gate**: report then stop; probes and builds need owner yes | Free (uses gitleaks, semgrep, osv-scanner if installed) | Excellent | Security QA |
| accessibility | same | WCAG 2.2 audit with Lighthouse and axe | No | Free | Good | Accessibility QA |
| image-generation | plugin `synced/.../image-generation` | Prompting guide for any image model | No | Free guide; generation costs credits elsewhere | Good guide, no generator | Media prompts |
| video-studio | plugin `synced/.../video-studio~g2` | Logo boards, logo intros, explainers, promo videos with voiceover | **Gate**: Step 1 question card | ElevenLabs credits for voice (about 900 per 60 s); Pexels and Mixkit free | Very good for promos | Media video |

---

## 2. 3D: the three.js family (13 skills)

All thirteen target three.js r186, show WebGLRenderer examples and close with a "WebGPU and TSL" section and a "Common Mistakes" list written as wrong code then right code. None asks questions, none needs an account. They are reference skills: they make the agent write correct code, they do not generate assets. Load them by the job, not all at once (each is 18 to 30 KB).

### threejs-react-three-fiber (load first for our stack)
- **Does:** R3F scene as JSX, Canvas props, hooks (`useFrame`, `useThree`, `useGLTF`), pointer events, drei helpers, adaptive performance, disposal, WebGPU renderer factory.
- **Versions:** `@react-three/fiber` 9.8, React 19, `@react-three/drei` 10.7.
- **Hard rules worth enforcing in our checker:** mutate through refs inside `useFrame`, never `setState` per frame; multiply motion by `delta`; never a positive `useFrame` priority unless the callback renders; `<Canvas shadows="percentage">` not the boolean (PCFSoftShadowMap is deprecated in r182); `useGLTF` not a loader in `useEffect`; `SkeletonUtils.clone` for skinned copies; `frameloop="demand"` plus `invalidate()` for static heroes; `<OrbitControls makeDefault />` not the raw class; `<Environment files="env.hdr" />` rather than Lightformer children when WebGPU is in play.
- **Performance kit it documents:** `Instances`, `Detailed` (LOD), `AdaptiveDpr`, `PerformanceMonitor` driving the `dpr` prop through state.
- **Fit:** every R3F hero, product viewer and scroll scene.

### threejs-asset-pipeline (essential before any model ships)
- **Commands:**
  - `npx @gltf-transform/cli inspect model.glb` before and after.
  - `npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp --texture-size 2048` for download size.
  - `optimize ... --texture-compress ktx2 --simplify false` for GPU memory (needs the `ktx` binary from KTX-Software 4.4.0 or newer).
  - Single passes: `draco`, `meshopt --level high`, `quantize`, `etc1s`, `uastc`, `webp`, `resize`, `weld`, `simplify --ratio 0.5 --error 0.001`, `join`, `instance --min 5`, `dedup`, `prune`, `gzip`.
  - React: `npx gltfjsx model.glb --transform` writes `Model.jsx` (or `--types` for `.tsx`) and `model-transformed.glb` (Draco, WebP textures capped at 1024 px by default).
- **Hard rules:** compression is the last command in a chain (anything after it decodes and rewrites uncompressed); run `weld` before `simplify` and `meshopt`; Draco needs `DRACOLoader`, meshopt needs `MeshoptDecoder`, KTX2 needs `KTX2Loader` with `detectSupport`; WebP and AVIF shrink the download but take 4 to 8 times more GPU memory than KTX2; `instance` skips any file with animation.
- **Fit:** every GLB from text-to-cad, Poly Haven, Sketchfab or a client.

### threejs-performance (3D QA gate)
- **Does:** measure with `renderer.info` after `render()`, cut draw calls (merge, instance, batch, LOD), fill rate, shadows, per-frame allocations, shader compile stalls (`compileAsync`), GPU compute particles.
- **Rules:** `renderer.setAnimationLoop` not `requestAnimationFrame`; `THREE.Timer` replaces the deprecated `Clock` (r183); dispose textures explicitly (material dispose does not free them); never disable frustum culling scene-wide; raycast an explicit list with layers.
- **Fit:** the 3D pass of our performance gate; pair with animation-performance and Lighthouse.

### The other ten, in one line each
| Skill | Use it when | Key rule or trap it prevents |
|---|---|---|
| threejs-fundamentals | Starting a vanilla scene, camera, resize, tone mapping, cleanup | Clean disposal and correct colour management |
| threejs-geometry | Custom shapes, 3D text, instancing, point clouds, lines | `InstancedMesh` and `BatchedMesh` instead of thousands of meshes |
| threejs-materials | Choosing Standard or Physical PBR, glass, clear coat, toon | `ShaderMaterial` is WebGL only; aoMap and lightMap read the UV channel you pick |
| threejs-lighting | Lights in physical units, shadows, HDR IBL, contact shadows | Shadow acne tuning; PBR glTF renders black with no light or environment |
| threejs-textures | Colour space, KTX2, render targets, atlases | sRGB for colour maps, linear for data maps |
| threejs-loaders | glTF with Draco, meshopt, KTX2; HDR and EXR; progress | Shared decoders, cloning skinned models, disposal |
| threejs-animation | Playing glTF clips, crossfades, bones, morph targets | Mixer update with delta; additive blending |
| threejs-interaction | Hover, click, drag on 3D objects, OrbitControls | Raycast lists not the whole scene |
| threejs-shaders | Displacement, fresnel, dissolve, extending built-in materials, porting GLSL to TSL | Output colour and tone mapping in custom shaders |
| threejs-postprocessing | Bloom, depth of field, SSAO, outline, grading | Pass order; selective bloom; renderer built-in effects without a composer |

**Quality verdict:** current (r186), precise and written as do-this-not-that. They cover engine correctness well. They do **not** cover: scroll-linked 3D with GSAP ScrollTrigger and Lenis, Gaussian splats, 360 panoramas, maps or art direction of a 3D hero. See Gaps.

---

## 3. 3D: the text-to-cad plugin

Location: `C:/Users/antoa/.claude/plugins/cache/.../text-to-cad/0.11.30/skills/` (the marketplace folder holds the same nine skills). CLI: `~/.local/bin/cad` (Windows `cad.exe`, installed with uv). Licence MIT. `cad --help` confirms document types `model`, `xbf`, `step`, `stl`, `glb`, `threemf`, `dxf`, `urdf`, `srdf`, `kicad_pcb`, `kicad_sch`, `gsl` and commands `cache`, `delete`, `doctor`, `mcp`, `plugin`, `run`, `server`, `telemetry`, `update`, `viewer`.

**Telemetry:** cad sends usage stats and crash reports; turn it off with `cad telemetry off` before client work.

### cad (the one we want)
- **Does:** writes a model as a Python script with build123d on OpenCASCADE, builds it in a local server, shows it in a live viewer page, exports STEP, STL, 3MF, GLB, xbf or DXF.
- **How to run:**
  1. `cad --version` (needs 0.11.12 or newer; `uv tool install --force cad` if missing; `cad update` if older).
  2. `cad server start` once.
  3. Write `src/product.py` with `@model` functions that take no arguments; `import build123d as bd` attribute style; set `part.label`, `part.color = "#hex"`, optional `part.material` from `bd_materials`.
  4. `cad run src/product.py` prints an `id:` and a `view:` URL.
  5. `cad model snapshot "$ID" out.png --preview` to look; `cad model inspect "$ID"` for bounds and mass.
  6. `cad model export "$ID" public/models/product.glb --tolerance 0.05 --angle 5` for a smooth web mesh.
- **Showcase animation for the web:** `animation(box, "showcase", duration=4)` with `.pose`, `.stagger("feet/*", by=(0,0,-20), step=0.5)`, `.rotation`, `.translation`, `.hide`. These are glTF animation channels baked into the GLB, so an exploded view or a reveal plays in R3F through `useAnimations` and can be scrubbed by ScrollTrigger.
- **GLB facts:** glTF 2.0, Y up, metres; one mesh per part named by path (`arm/head/pin_1`); PBR material per look with IOR, transmission, clear coat, anisotropy and emission extensions. STL and 3MF are millimetres.
- **Hard rules:** units mm, +Z up in the model; a model function takes no arguments; numbers come from geometry, never a picture; dropping a requested feature must be reported; `--tolerance` and `--angle` refuse an export that mixes mesh and STEP files.
- **Asks or waits:** no. It shows the viewer link and carries on.
- **Limits:** it is mechanical CAD. Great for hard-surface objects (bottles, devices, furniture, fixtures, packaging, machine parts, simple architectural massing). Poor for organic forms (food, faces, plants, fabric). Not textured: looks are flat PBR colours, no texture maps.
- **Then:** always pass the GLB through threejs-asset-pipeline (`optimize` with meshopt or Draco) before it ships.

### render
- **Does:** Blender as a Python module (bpy 5.2.3, Blender 5.2 LTS) loads the cad GLB with `cad.blender.load` and renders stills, turntables or films. EEVEE for 1080p drafts in seconds, Cycles with OIDN for finals.
- **How to run:** export GLB, write `render.py` (scene built in code from `read_factory_settings(use_empty=True)`), `cad run render.py`. Turntable: camera on an empty that turns once. Film: `model.play("clip")` then mp4.
- **Rules:** load only with `cad.blender.load` (the plain importer poses parts wrong); draft before final; glass as `transmission=1`; Blender's importer ignores texture maps and anisotropy.
- **Cost:** first run downloads 260 to 430 MB; Cycles is minutes a frame without a GPU. No account.
- **Fit:** poster frames for a 3D hero (the LCP image while the Canvas loads), product stills for e-commerce cards, a turntable mp4 as a cheap alternative to live WebGL on mobile.

### implicits
- SDF models in `.gsl` with live sliders. **The skill says `gsl` has no Windows build.** It is a hard stop on this machine. It also only fires when the user explicitly asks for an SDF model.

### The other six
engineering-drawing (dimensioned PDF sheets), fea (CalculiX static stress), pcb (KiCad boards), print3d (OrcaSlicer, Bambu), sendcutsend (order checks), robot-simulation (URDF, SRDF, MJCF). None helps a marketing website. Possible niche: an engineering or manufacturing client who wants a real drawing or a stress picture on a case-study page.

**Verdict:** cad plus render is the best installed route to an original, licence-clean 3D product model for a hero or a product page, as long as the object is hard-surface.

---

## 4. Research and build skills

### reverse-engineer-anything
- **Does:** builds an evidence-backed model of a codebase, UI or live product: inventory, shape map, one vertical slice, invariants, parity matrix, plan. For UI it separates structure, type, colour, motion, interaction, content and accessibility.
- **Commands:** `rg --files -g 'package.json' ...` inventory; targeted `rg`; `git log --follow`; run the app or tests.
- **Output:** a report in fixed order (what it is, how it works, contracts, parity matrix, risks with observed or inferred labels, plan).
- **Asks or waits:** stops to ask if the reference is missing, needs a third-party account, would bypass a control or has two materially different readings. **Bypass:** always pass the URL or screenshots in the prompt and state the intended reading.
- **Hard rules:** no bypassing auth, DRM or rate limits; never redraw a third-party logo; cite paths; "observed" only for what ran.
- **Verdict:** solid method, generic. Best for "match this award site's scroll behaviour" when paired with a browser capture and the GSAP skills.
- **Fit:** research for every category; migrating a client's old site.

### charles-extract-aesthetic
- **Does:** turns a set of examples (posts, a board, a site, a video) into `STYLE.md` plus `PICTURES.md`, measured and proven by blind critics until copies cannot be told from originals. A cheaper "breakdown" mode stops after naming and measuring.
- **Kit:** `python3 -I <kit>/essence.py` (on Windows use `python -I`) with `fetch`, `search`, `frames`, `sheet`, `grid`, `zoom`, `probe`, `edge`, `palette`, `ink`, `set`, `shot --size 1440x900 --digest`, `site`, `blind`, `score`, `freeze`, `lineup`, `judge`, `tally`, `reply`, `page`, `check`. Needs Pillow, NumPy, Chrome, ffmpeg.
- **Websites:** captures each distinct screen at 1440x900 and 390x844 plus a `site.js` digest of type styles, colours, radii, shadows, motion and CSS variables.
- **Output:** `essence/<slug>/` with `refs/` (git-ignored, others' work), `essence.json`, `STYLE.md`, `PICTURES.md`, `page/`, `rounds/`, `LOG.md`.
- **Asks or waits:** explicitly forbids waiting for a person ("no prompts, logins or approvals"). Good for automation.
- **Cost:** the full run is many agents for an hour or more per round, up to 5 rounds; it warns that parallel runs share one usage limit. Proof needs an image model in session for picture-led looks.
- **Verdict:** the most rigorous style tool installed. Use the breakdown mode by default; the full run only when a client's look must be reproduced across many new pages or images.
- **Fit:** art direction from a client's Instagram (beauty, food, hospitality, fitness) or from a reference award site.

### bunshin
- **Does:** the heaviest genjutsu pipeline: read, summon (tier and cost), harvest real material, four research clones plus synthesis, direction gate with Impeccable, material, foundation, page clones in parallel, prove, five review lenses, refine loop, seal.
- **Tiers (its own estimates):** lean about 6M subagent tokens and 3 to 4 hours; standard about 8 to 9M and 4 to 6 hours; full about 12 to 13M and 6 to 10 hours.
- **Asks or waits:** asks twice (tier, then direction). In a headless run it stops after READ unless the prompt names the tier; it marks every gate **UNVALIDATED**. Never installs a dependency without asking; never commits, pushes or deploys anything.
- **Blocking finding on this machine:** bunshin needs the genjutsu `_jutsu` modules (a folder holding `motion-principles`). None was found in `~/.claude/skills`, `~/.agents`, `~/.codex` or the plugin cache. Its own script then prints "could not find the genjutsu modules" and stops. `cast` and `paint` share the same dependency. Fix: install the full bundle (`/plugin marketplace add AThevon/genjutsu` then `/plugin install genjutsu`; alternatively `npx skills add https://genjutsu.athevon.dev -g`); `npx skills add AThevon/genjutsu` alone installs pipelines without modules.
- **Bypass for automation:** name the tier and pre-answer the direction in the prompt; pre-approve the scaffold install.
- **Verdict:** strong ideas (one art director, disjoint file ownership, evidence or it did not happen) but not runnable today and expensive. Borrow its rules for our own orchestration; run it only after the modules are installed and the budget is agreed.

### mls-bridge-integration (real estate core)
- **Does:** direct MLS feed through Bridge Interactive, Spark, Trestle, MLS Grid or the MLS's own RESO Web API, with no IDX vendor. Covers paperwork, tokens, OData queries, replication, media, rate limits, sync job, schema, widgets, compliance and blockers.
- **References:** `concepts.md`, `bridge-api.md`, `mls-directory.md` (FMLS, Georgia MLS, template), `implementation.md`, `compliance.md`, `blockers.md`, `communicating.md`. Facts dated 2026-12-03; the skill demands fresh verification and labels (confirmed, reported, estimate).
- **Architecture:** Bridge RESO API with a server token every 1 to 6 hours to a sync job, to our database, to pages and widgets. Token never in the browser (`BRIDGE_SERVER_TOKEN`, `BRIDGE_DATASET_ID`). Seed with `/Property/replication`, then incremental by `BridgeModificationTimestamp`, reconcile removals, honour `Burst-RateLimit-Remaining` and 429 back-off. NAR IDX refresh at least every 12 hours.
- **Widgets:** one `ListingScope` config (`all`, `office`, `agent` by MLS ID) with limit, sort and filters, so "enter an agent ID" drives a page.
- **Compliance:** respect `InternetEntireListingDisplayYN` and `InternetAddressDisplayYN`; attribution, disclaimers and price hiding per that MLS.
- **Asks or waits:** needs which MLS, who applies (the broker), whether replication is allowed. Build can start on the Bridge test dataset while approval is pending. **Bypass:** default to the test dataset and RESO field names; flag the paperwork in the report.
- **Cost or account:** MLS application and data fees vary; the broker must apply; Bridge docs are JavaScript rendered (read them in a browser, plain fetchers return a shell).
- **Verdict:** essential and well judged. It covers data, not presentation: map search, virtual tours and property-page design come from other skills.

### charles-app-audit (security QA)
- **Does:** maps the app, picks checks by tree (secrets, cost caps, supply chain, privacy always; database access, injection, auth, messaging, AI, payments, sensitive data, kids, stores when true), proves each finding to a stranger, rates severity, writes a table.
- **Tools it uses if installed:** gitleaks on history, semgrep, osv-scanner or `npm audit`, `supabase db advisors --linked`.
- **Asks or waits:** **report then stop**; no code change until the owner picks fixes; live probes and builds only with the owner's yes; builds use `npm ci --ignore-scripts` without production env. **Bypass for our pipeline:** run it report-only as a QA lens; the build agent applies fixes in a separate step that the run brief pre-approves.
- **Relevance to marketing sites:** contact and lead forms (email cost, spam), API routes, analytics and consent (privacy before consent), MLS tokens (must stay server side), booking or payment widgets, chat widgets calling a model.
- **Verdict:** excellent, proof-driven. Run before every launch.

### accessibility
- **Does:** WCAG 2.2 audit led by evidence: Lighthouse (Chrome DevTools MCP `lighthouse_audit` if present, else `npx lighthouse <url> --only-categories=accessibility`), `axe <url>` from `@axe-core/cli`, then manual checks (keyboard, focus visible and not obscured, target size, dragging alternatives, reduced motion, forms, ARIA, live regions).
- **Asks or waits:** no.
- **Verdict:** good and current (covers the 2.2 additions). Especially important for our heavy motion: `prefers-reduced-motion` fallbacks for GSAP, Lenis and R3F plus a non-drag alternative for 3D viewers and sliders.

---

## 5. Media plugins

### image-generation
- **Does:** a model-agnostic prompting guide: the six-part skeleton (subject, action, setting, composition, lighting, style), vocabulary, positive framing, mode patterns (photoreal, illustration, logo, text in images, product mockups, infographics, minimal layouts, UI mockups), reference inputs, the preserve-list for edits, API parameters, a debugging checklist.
- **It generates nothing itself.** Generators in this environment: ElevenLabs `creative_generate_image` and `creative_edit_image` (credits), Figma `generate_image`, the logo-maker plugin (ManyMotions credits, asks for sign-in).
- **Rules:** prose not keyword soup; first try at medium quality and n=1; save every prompt with its output.
- **Asks or waits:** no.
- **Verdict:** good discipline layer. Policy for client sites: real photography first; generated images only for abstract backgrounds, textures, mood plates and placeholder art clearly marked, never as fake staff, fake rooms of a real listing or fake food of a real menu.

### video-studio
- **Does:** four modes. Logo concepts (Fineline, Solid Geometry, Letter Mark, Crest, Pure Type, Hidden Shape, PNG plus editable SVG). Logo intro 5 to 8 s (Draftline, Neon Pulse, Pop Burst, Gold Reveal). Explainer 12 to 30 s at 1280x720 (Cosmo Pop, Sketchbook Bloom, Lantern Shadows). Promo 15 to 90 s in Brightline: real stock footage, white cards, counters, charts, maps, step tracks, voiceover and captions. Its description names real estate videos explicitly.
- **Scripts:** `kit/assemble.py`, `kit/render.mjs` (headless Chrome), `logo/logo_intro.py`, `logo/logo_board.py`, `promo/prep_clips.py`, `promo/place_vo.py`, `promo/final_mix.sh out/render.mp4 media/voiceover.mp3 out/<Name>.mp4 0 7` (ducks music, normalises to -16 LUFS), `scripts/fetch_fonts.py`, `scripts/add_style.py`.
- **Setup:** `pip install skia-python uharfbuzz fonttools brotli svg.path scipy potracer`, ffmpeg, node, Playwright, Chrome. Google Fonts only.
- **Sources:** footage from Pexels and Mixkit (tests the hosts first); voice from ElevenLabs (`creative_list_voices`, one take with `generations_count: 1`, never retried; about 900 credits for 60 s); brand facts via Firecrawl.
- **Asks or waits:** **Step 1 is an AskUserQuestion card** (mode, style, duration, ratio, voiceover, language) plus plain-text asks for brand material; the promo script is shown before recording. It says "if the user is away, take the most reasonable reading and carry on". **Bypass:** pre-answer every card field in the prompt (for example "Promo video, Brightline, 30 s, 16:9, voiceover in English") and attach the brand kit or URL.
- **Rules:** never generate video with a model; never present stock people as the brand's team; same copy rules as our house style.
- **Verdict:** very good for a hero background loop, a property promo or a social cut. Output MP4 must still be compressed for the web (H.264 and AV1 or VP9, poster frame, muted autoplay loop).

---

## 6. MCP-served skills (from description only)

The skill listing in this environment names these skills without description text, so each entry below is inferred from its name and from the tools and instructions its MCP server exposes. Verify by loading the skill before relying on it.

| Skill | Likely does | Cost | Fit |
|---|---|---|---|
| Firecrawl brand-identity (from description only) | Pulls a site's logo, colours, fonts and tone (Firecrawl scrape has a `branding` format) | Firecrawl credits per scrape | Harvest step for redesigns, every category |
| Firecrawl design (from description only) | Design research or capture of a reference site | Credits | Reference study next to reverse-engineer-anything |
| Firecrawl seo-audit (from description only) | Crawls a site for SEO problems | Credits | Pre-redesign baseline and launch QA |
| Firecrawl local-businesses (from description only) | Finds local businesses and their details through Alexandria place providers | Credits per capability | Competitor maps for clinics, restaurants, gyms, salons, agents |
| Firecrawl property-listings (from description only) | Property listing data through Alexandria real-estate providers | Credits per capability | Market research and comps; **not** a licensed IDX feed, so never display it as listings |
| Firecrawl video-transcripts (from description only) | Transcripts of public videos | Credits | Mining a client's YouTube for copy and facts |
| Firecrawl read-docs (from description only) | Reads current library documentation | Credits | Fresh API facts for GSAP, Lenis, R3F, Next.js |
| Figma figma-shaders (from description only) | Creates and edits Figma shaders (`create_shader`, `get_shader`) | Figma seat limits | Prototype a shader look before porting to GLSL or TSL |
| Figma figma-implement-motion (from description only) | Turns Figma motion (`get_motion_context`) into code | Figma seat limits | Only when a designer hands over a Figma file with motion |
| Figma figma-design-to-code (from description only) | Mandatory guide before `get_design_context`; adapts a frame to the project's components | Figma seat limits | Only when a Figma file exists |

---

## 7. Business categories: who benefits from what

### Real estate (in detail)
| Need | Skills, in order | Notes |
|---|---|---|
| Listings feed | mls-bridge-integration | Direct RESO feed, sync job, own database; test dataset while approval is pending |
| Listing grid and search | mls-bridge-integration (data, `ListingScope`), accessibility (filters, keyboard) | Filters by city, price, beds, type; agent and office widgets from config |
| Property detail page | mls-bridge-integration (media, compliance), threejs-react-three-fiber only for a 3D model if one exists | Photos from the feed, attribution and disclaimers, seller opt-outs respected |
| Maps | None installed | Gap: MapLibre or Mapbox with clustering; Latitude and Longitude come from the feed |
| Virtual tours | None installed | Gap: 360 panoramas, Matterport embeds, Gaussian splats; three.js skills help only with a custom panorama viewer (sphere with an equirectangular texture, threejs-textures plus threejs-interaction) |
| New development hero | cad (massing model of a building or a stylised floor), threejs-asset-pipeline, threejs-lighting, threejs-postprocessing, render for the poster frame | Hard-surface massing is in cad's lane; photoreal architecture is not |
| Floor plans | None installed | Gap: plan images from the listing or SVG plans; cad can extrude a simple plan but has no architectural tooling |
| Promo video | video-studio (Brightline promo) | Stock footage plus voiceover; never stock people as the brokerage's agents |
| Market research | Firecrawl property-listings and local-businesses (from description only) | Research only, never displayed as IDX |
| Launch QA | charles-app-audit (token server side, lead forms), accessibility | |

### Other categories
| Category | Best extra skills | Why |
|---|---|---|
| Hospitality (hotels, resorts) | charles-extract-aesthetic (breakdown), video-studio promo, image-generation for mood plates, threejs-postprocessing for an atmospheric hero | Mood is the product; real room photos win; 3D only as atmosphere |
| Food and restaurants | charles-extract-aesthetic from the client's Instagram, video-studio promo or logo intro | Food is organic, so cad does not fit; real food photography only |
| Retail products and e-commerce | cad, render, threejs-asset-pipeline, threejs-react-three-fiber, threejs-materials, threejs-interaction | Configurators, exploded views (cad `animation()` channels), turntables as mp4 fallbacks |
| Beauty and cosmetics | cad (bottles, jars, compacts), render, threejs-materials (glass, clear coat), threejs-postprocessing | Hard-surface packaging is cad's sweet spot; transmission and clear coat look premium |
| Clinics and healthcare | accessibility (highest priority), charles-app-audit (privacy, health data rules), Firecrawl local-businesses | Trust and compliance over spectacle; booking forms are the risk |
| Fitness and gyms | video-studio promo, charles-extract-aesthetic, cad for equipment hero | Energy from footage; equipment is hard-surface |
| Education | video-studio explainer modes, accessibility | Explainers carry the message; accessibility is often a legal duty |
| Events and venues | video-studio promo and logo intro, threejs-shaders for a branded hero | Countdown, lineup, venue map (map gap again) |
| Automotive | cad for parts or accessories, threejs-react-three-fiber, threejs-lighting (HDR), threejs-performance; a licensed car GLB from a source in `design_assets.md` | Full cars are too organic for cad; buy or license the model and optimise it |
| Tech and SaaS | threejs-shaders, threejs-postprocessing, threejs-geometry (points, instancing), cad for hardware products | Abstract shader heroes fit; product renders for hardware |

---

## 8. Decision guide: for this need use this skill

| Need | Use |
|---|---|
| Write any R3F component | threejs-react-three-fiber |
| Make an original 3D product model (hard surface) | cad, then threejs-asset-pipeline |
| Make an exploded view or reveal that scrolls | cad `animation()` exported in the GLB, played with `useAnimations`, scrubbed by gsap-scrolltrigger |
| Compress or validate a GLB | threejs-asset-pipeline (`inspect`, `optimize`, `gltfjsx --transform`) |
| Load models, HDRs and textures correctly | threejs-loaders, threejs-textures |
| Make materials look premium | threejs-materials, threejs-lighting |
| Add bloom, depth of field or grading | threejs-postprocessing |
| Write a custom shader or port GLSL to TSL | threejs-shaders |
| Click, hover or orbit 3D objects | threejs-interaction |
| Play or blend model animations | threejs-animation |
| A 3D scene is slow | threejs-performance, then animation-performance |
| Poster frame, product still or turntable video | render (EEVEE draft, Cycles final) |
| Copy a reference site's behaviour | reverse-engineer-anything |
| Name and reproduce a look from examples | charles-extract-aesthetic (breakdown first, full run if needed) |
| Get a client's brand colours, fonts and logo | Firecrawl brand-identity (from description only) |
| Real estate listings on the site | mls-bridge-integration |
| Prompt an image model | image-generation, then ElevenLabs or Figma generators |
| Promo, logo intro or explainer video | video-studio with every card field pre-answered |
| Security, cost and privacy check before launch | charles-app-audit (report only, fixes pre-approved separately) |
| WCAG 2.2 check | accessibility |
| Whole-site multi-agent build | bunshin, only after the genjutsu modules are installed and a tier is named |
| SDF or implicit model | Not on Windows (implicits has no gsl build) |

## 9. Recommended order in a build

1. **Research:** Firecrawl brand-identity and seo-audit on the old site (from description only); reverse-engineer-anything on references; charles-extract-aesthetic breakdown on the client's social look. Real estate: start mls-bridge-integration paperwork on day one, because approval is the long pole.
2. **Direction:** decide whether 3D earns its place (product, atmosphere or none) by category, using section 7.
3. **Media sourcing:** client photos first; cad for hard-surface products; licensed GLBs and HDRIs from `design_assets.md` sources; image-generation only for abstract plates.
4. **3D production:** cad model, `cad model export` GLB, `gltf-transform inspect` and `optimize`, `gltfjsx --transform`, then render a poster frame with render.
5. **Build:** threejs-react-three-fiber with loaders, materials, lighting, shaders and postprocessing as needed; GSAP and Lenis from the motion audit. Real estate: sync job and listing pages from mls-bridge-integration.
6. **Video:** video-studio promo or logo intro, compressed for the web with a poster.
7. **QA:** threejs-performance, accessibility (reduced motion, keyboard, target size), charles-app-audit report, then fixes.
8. **Launch:** mls compliance pass for real estate; telemetry off on cad; credits spent noted.

## 10. Gaps still uncovered

- **genjutsu modules missing:** bunshin, cast and paint cannot run until the full bundle is installed.
- **Implicits on Windows:** no gsl build; organic SDF shapes are out.
- **Scroll-linked 3D:** no skill joins R3F with GSAP ScrollTrigger and Lenis (shared ticker, camera paths, scrubbed `AnimationAction.time`, pinning a Canvas). Needs a playbook recipe.
- **Virtual tours and splats:** no skill for 360 panoramas, Matterport embeds, Gaussian splats (for example Spark or the drei `Splat`) or photogrammetry.
- **Maps:** no MapLibre or Mapbox skill for listing maps, clustering, store locators or venue maps.
- **Floor plans:** no skill to turn a plan into an interactive SVG or 3D plan.
- **Organic 3D models:** cad cannot make food, people, plants or cars; text-to-3D generation (a generative mesh service) is not installed; licensed libraries remain the route. The free game-ready model pack the user found (engrlog Substack post, 3,422 models) is unverified: check each pack's licence against the rules in `design_assets.md` (no NonCommercial for client work) before use; expect game-style low-poly art that suits playful brands more than premium ones.
- **Video compression for the web:** video-studio delivers MP4 but no skill encodes AV1 or VP9 variants with posters and sizes.
- **Image generator inside the playbook:** image-generation is prompts only; generation depends on ElevenLabs or Figma credits.
- **MCP-served skills unread:** the Firecrawl and Figma skills above need loading once to confirm what they actually do and cost.
