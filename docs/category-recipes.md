# Category recipes

A detailed recipe for every category in [categories.md](categories.md): the feeling, then exact values for the hero, scroll, motion, type, colour, interaction, sections, tracking, signature ideas and what to avoid. Each was drawn from 2024 to 2026 award-winning sites in that category; the sources are in the research notes.

How to use one: start from its values, then pass the [originality test](quality-standard.md#originality-test). The signature ideas are examples of ideas that come from the business itself; find this business's own version rather than copying one. Mobile versions follow [responsive.md](responsive.md).

Fonts and colours named in a recipe are candidates to test, never answers. Pick them by [brand.md](brand.md): an overused default face (Inter, Geist, Manrope, Instrument Serif, Fraunces, Bricolage Grotesque and the rest of its list) needs a written reason in `DESIGN.md`. Body text stays at 16px or more.

## Contents

- [Restaurant, cafe, bakery, bar](#restaurant-cafe-bakery-bar)
- [Construction, engineering, manufacturing](#construction-engineering-manufacturing)
- [Logistics, transport, automotive](#logistics-transport-automotive)
- [SaaS, AI, software, developer tools](#saas-ai-software-developer-tools)
- [Finance, fintech, crypto, insurance](#finance-fintech-crypto-insurance)
- [Agency, studio, freelancer, portfolio](#agency-studio-freelancer-portfolio)
- [Fashion, retail, streetwear, beauty products](#fashion-retail-streetwear-beauty-products)
- [Health, clinic, dental, wellness, fitness](#health-clinic-dental-wellness-fitness)
- [Education, courses, coaching](#education-courses-coaching)
- [Travel, hotel, tourism, events](#travel-hotel-tourism-events)
- [Local services: salon, repair, cleaning, legal, accounting](#local-services-salon-repair-cleaning-legal-accounting)
- [Non-profit, community, NGO](#non-profit-community-ngo)
- [Personal brand, creator, influencer](#personal-brand-creator-influencer)
- [Gaming, entertainment, music, nightlife](#gaming-entertainment-music-nightlife)
- [Real estate, general: agencies, developers, rentals](#real-estate-general-agencies-developers-rentals)
- [Luxury real estate, villas, premium interiors](#luxury-real-estate-villas-premium-interiors)

### Restaurant, cafe, bakery, bar

The feeling: you can almost smell it. Warm, tactile and appetite first. It should feel like a place with a voice, not a template with food photos.

What the current winners do: giant expressive type with tiny body copy (one natural wine bar sets its name at about 340px over 13px body text), menus written as live HTML lists, headings in plain spoken words ("Pouring now", "Come by", "Something to share") and the venue's own art or signage used as the brand. Venues with an events programme put "What's on" above everything else.

| Part | Recipe |
|---|---|
| Hero | Full-screen (`100dvh`). Pick one of two. A: a type-led hero where the venue name is set at `clamp(5rem, 22vw, 21rem)` and one cut-out dish or glass breaks through the letters (`mask-image` or a stacked PNG with `z-index` between two text layers). B: one macro loop of 6 to 10s (steam, a pour, dough folding), muted, `playsInline`, with an AVIF poster. Add a live status chip built from the real opening hours ("Open now · kitchen until 22:30" or "Opens 08:00 tomorrow"). The media settles from scale 1.06 to 1 over 1.6s with `power2.out`. Put the primary CTA (Book or Order) in the first view, with the phone number one tap away on mobile |
| Scroll | Lenis with `lerp: 0.1 to 0.12` and `wheelMultiplier: 1`. That is snappier than luxury property because food sites are browsed fast. Use `syncTouch: false` so mobile keeps native momentum. Do not use scroll snapping. The menu section must scroll natively and stay readable without JS |
| Depth | Ingredient cut-outs (herbs, crumbs, ice, citrus peel) on two or three layers around a fixed plate, using `yPercent: -20 to -40` with `scrub: 0.6`. Add a slight rotation (`rotate: -6 to 6`) on the top layer only. Use no more than five floating objects per section |
| Image expansion | Plate reveal: a dish photo grows from `clip-path: circle(18% at 50% 50%)` to `circle(75% at 50% 50%)` while pinned for 80 to 100vh with `scrub: 1`. Bars use a glass silhouette instead: an SVG `clipPath` that scales from 0.4 to 1 |
| Reveals | Two tempos. Casual (cafe, burger, taqueria): characters rise 0.6 to 0.8s with `back.out(1.4)` and a 0.03s char stagger. Fine dining: masked lines rise 1.1 to 1.3s with `cubic-bezier(0.22,1,0.36,1)` and a 0.1s line stagger. Menu rows fade up 16px over 0.5s with a 0.04s stagger and play only once |
| Type | One expressive display face does all the shouting: Instrument Serif, Fraunces (turn up the `SOFT` and `WONK` axes for bakeries), Gloock, Bricolage Grotesque (condensed widths for bars) or Big Shoulders Display for loud street food. Set it at 14 to 24vw for the hero and 6 to 10vw for section heads. Body copy is 15 to 17px in a plain grotesk (Inter, Instrument Sans or Geist). Prices use `font-variant-numeric: tabular-nums`, set right-aligned in a mono (JetBrains Mono or Geist Mono) at 0.9em |
| Colour | Take the palette from the food and the room, never from a template. A bakery might use crust `#C8873A`, butter `#F3E3B5` and espresso `#2B1A12`. A bistro might use sage `#72735F` on cream `#F5F3E7` with deep green `#1A2E18` text. A night bar might use soot `#120D0B` with one neon from its signage on a single element per screen. Daytime cafes stay light. Keep any pure `#000` background for bars only |
| Hover and cursor | Menu rows on `pointer: fine`: a dish photo follows the cursor at a 24px offset with a lerp of 0.15 and rotation linked to horizontal velocity (clamped from -4 to 4deg), fading in over 0.2s. On touch, tapping a row expands it inline with the photo and allergens. Buttons get a 0.3s label roll (text swaps up). No custom cursor is needed beyond the dish follower |
| Timing | Casual: 0.4 to 0.8s. Fine dining: 0.9 to 1.4s. Nothing runs longer than 1.5s. Skip the preloader, or keep it under 1.2s and only when a video must buffer |
| Sections | Hero with live status and Book/Order. Then today's menu ("On the pass today", HTML, updated from a CMS). Then the room (a horizontal photo strip of 4 to 6 images). Then the story in two or three sentences with one portrait of the people. Then What's on (events, residencies, supper clubs). Then groups and private dining. Then find us (map, hours, transport, accessibility). The footer repeats booking, hours and phone. Never ship the menu as a PDF only |
| Tracking | `cta_book_table`, `cta_order_online`, `menu_view`, `menu_item_expand`, `directions_click`, `phone_click`, `event_open`, `private_dining_enquiry`, `gift_card_click`, `status_chip_seen` |
| Reduced motion | The video is replaced by its poster. Cut-outs stay fixed in place. The cursor follower becomes a thumbnail column beside the menu. The time-of-day content swap (below) still runs because it is content, not motion |
| Performance | Hero video at 720p, 1.5MB or less (AV1 or HEVC plus an H.264 fallback), poster AVIF at 120KB or less. Dish images AVIF at 1200w with `sizes` set. LCP under 2.0s on 4G. The menu is server-rendered with `Restaurant` and `Menu` JSON-LD so it ranks and shows in map results |
| Signature ideas | 1. Service clock: the site follows the kitchen's real day. Breakfast photography and menu before 11:00, lunch until 15:00 and the bar list after 18:00, driven by the real hours in the CMS. 2. Today's chalkboard: specials typed by staff into one CMS field render in a hand-lettered variable font with an SVG chalk-dust filter (`feTurbulence` plus `feDisplacementMap`) and a stamp such as "written 11:40 by the kitchen". 3. Proof and pour meters: for a bakery, a scroll-linked dough blob rises (`scaleY` 1 to 1.35) beside the real proofing timeline of their sourdough. For a bar, a glass fills to scroll progress while you read the cocktail list and empties when you reach the booking form |
| Avoid in this category | Slow drone video of an empty dining room. Playfair Display with gold on black as "luxury". PDF-only menus. Instagram grid embeds as the main content. Stock "chef plating with tweezers" shots. Parallax on every food photo. Spinning-plate loaders. Five-star review carousels with no source. Booking widgets in iframes that break on mobile |

Sources: [research/notes/recipes_batch1.md](../research/notes/recipes_batch1.md)

### Construction, engineering, manufacturing

The feeling: precision you can check. Heavy, exact and calm. Show the drawings before the renders and the proof before the promise.

What the current winners do: mono spec type beside an industrial grotesk, long project indexes with real metadata, short blunt promises ("Do it once. Do it right.", "We hit the date. Full stop."), process-phase entry points ("Where do you want to join the process?") and one strong signal colour on concrete greys or black.

| Part | Recipe |
|---|---|
| Hero | Full-screen (`100dvh`) split at 5/7 columns. Left: a promise headline of six words or fewer. Right: a site timelapse loop (8 to 12s) or a section drawing that draws itself (`stroke-dashoffset` from path length to 0 over 1.6 to 2.2s, `power1.inOut`, 0.04s stagger per path group). A proof strip sits pinned to the bottom edge in mono, for example "412 projects delivered · 2.1M hours without lost-time injury · since 1969". The media settles from scale 1.04 to 1 over 1.4s with `power2.out` |
| Scroll | Lenis with `lerp: 0.1`. Pinned stories snap to phase points (`snap: { snapTo: 1 / (phases - 1), duration: 0.4 to 0.6, ease: "power2.inOut" }`). Firm and deliberate, never floaty |
| Depth | Exploded axonometric: building layers (foundation, frame, envelope, services, fit-out) as stacked SVG or an R3F model. On scroll they separate along Y by 0 to 120px each (`scrub: 1`), with labels on leader lines drawn by `scaleX` 0 to 1. Manufacturing swaps the building for the product's own assembly |
| Image expansion | Blueprint to photo: a technical drawing (drawing blue `#1D3B8A` on paper, `mix-blend-mode: multiply`) is wiped away by `clip-path: inset(0 100% 0 0)` to `inset(0 0% 0 0)` on the finished photo beneath. Pin for 100vh with `scrub: 1`. A thin vertical rule rides the wipe edge with live mm readout |
| Reveals | Hard-edged reveals, not soft fades. Lines slide up 0.7 to 0.9s with `power3.out` and a 0.06s stagger. 1px rules draw with `scaleX` 0 to 1 over 0.8s from the left. Figures count up over 1.2s with `tabular-nums`, only once and only for figures that matter (three per page at most) |
| Type | Industrial grotesk for display: Archivo (use the `wdth` axis at 110 to 125 for headlines), Schibsted Grotesk, Inter Tight or Geist, at 6 to 10vw with `-0.03em` tracking and weight 500 to 600. Mono for specs and captions: JetBrains Mono, IBM Plex Mono or Geist Mono at 11 to 12px, uppercase, `+0.06em`. Body 16 to 18px |
| Colour | Concrete base `#E9E7E2` or `#F5F5F5` with ink `#111111`. One signal colour, used on less than 5% of the area: signal red `#E80000`, hi-vis orange `#FF6A13` or site green `#008150` (black base works well with green). Drawing blue `#1D3B8A` is reserved for technical layers only |
| Hover and cursor | Over drawings only, a crosshair cursor with a live coordinate readout (`x 12 400 mm · y 3 150 mm`) in mono. Project index rows reveal a thumbnail and metadata on hover (sector, value band, GFA in m², completion year). Links get a 1px underline that draws from the left over 0.3s. Nothing bounces |
| Timing | 0.5 to 0.9s for reveals. Pinned stories run 150 to 250vh. No overshoot easing anywhere |
| Sections | Hero promise with proof strip. Then sectors (six at most, each with a real project image). Then a process phase picker (Feasibility, Permits, Design, Build, Handover). Then a filterable project index (a table, not a card grid). Then one feature case study (blueprint to photo). Then safety and quality as measured numbers. Then people and careers. Then offices on a map. The final CTA is a tender or site-plan upload |
| Tracking | `cta_request_tender`, `cta_book_consult`, `site_plan_upload`, `phase_select`, `project_filter_use`, `project_open`, `spec_sheet_download`, `careers_click`, `office_contact_click` |
| Reduced motion | Drawings appear complete. The exploded view shows its separated state as a still. The section-cut slider (below) still works because the user drives it. Counters show final values |
| Performance | glTF models Draco-compressed at 2MB or less, loaded only when in view. Static image fallback when `navigator.hardwareConcurrency <= 4` or `saveData` is on. SVG drawings simplified to 400 paths or fewer. The project index paginates at 24 rows |
| Signature ideas | 1. Section cut: a draggable vertical plane slices through the hero building (R3F `clippingPlanes` or two stacked images with a moving `clip-path`), exposing structure, services and finishes as you drag. 2. Promise ledger: every promise is paired with a measured figure from their own records and a link to the project that proves it, for example "We hit the date" next to "94% of 2025 projects handed over on or before contract date". 3. Phase picker: visitors choose where they are (land bought, permit pending, design ready) and the page reorders its case studies and switches the CTA between "Send us your site plan" and "Request a tender pack". For manufacturers, a tolerance view: the part turns in R3F with dimension callouts and live ±0.01mm readouts |
| Avoid in this category | Hard-hat stock photos and handshakes. Drone fly-over hero video with no message. The navy and orange template palette. "Building the future" or "Excellence in every project" headlines. Service icon grids. Counters rolling up from zero in every section. Generic render galleries with no project data |

Sources: [research/notes/recipes_batch1.md](../research/notes/recipes_batch1.md)

### Logistics, transport, automotive

The feeling: momentum under control. Things are moving on time and you can see where.

What the current winners do: huge type (a European haulier sets "Transport & Logistics" at 240px in red `#F32735` and navy `#011C4D` on `#F2F2F2`), fleet video and operations shown as features (GPS traceability, a 24/7 traffic desk, a control tower). Car makers go the opposite way: almost silent pages, 12px body, condensed headings, heritage and events. recent.design shows route-map cards and live map components replacing globes.

| Part | Recipe |
|---|---|
| Hero | Full-screen (`100dvh`). Logistics: the company's real network as a map (MapLibre GL with a custom monochrome style or a hand-drawn SVG) with route lines animating between real hubs (`stroke-dashoffset` loop, 6 to 10s, `ease: "none"`, `repeat: -1`). The headline sits over it in one line. Automotive: the vehicle in a dark studio while a specular light sweep crosses the bodywork (a gradient `mask` moved from -100% to 200% over 2.4s with `power2.inOut`, played once) |
| Scroll | Lenis with `lerp: 0.08 to 0.1`. One horizontal journey section pinned: `x` from 0 to `-(track.scrollWidth - innerWidth)` with `scrub: 1` and `end: "+=300%"`. Use `containerAnimation` for reveals inside the horizontal track |
| Depth | A vehicle, container or parcel crosses sections at its own speed (`x` scrubbed at 1.4x the scroll), road markings or rail sleepers repeat at 2x and the background stays still. Add a motion blur of `filter: blur(0 to 2px)` mapped from `ScrollTrigger.getVelocity()`, clamped and eased back to 0 over 0.3s |
| Image expansion | Container doors: two halves of a container front open with `xPercent: 0` to `-50` and `50` while the photo behind scales from 1.1 to 1. Pin for 100vh. Automotive: a window wipe from `inset(0 50% 0 50%)` to `inset(0 0% 0 0%)` on the interior shot |
| Reveals | Everything enters along the axis of travel: `x: 40 to 80px` to 0 over 0.7s with `power3.out`. Numbers and lane names use a departure-board flip: each character goes `rotateX: -90` to 0 over 0.35s with a 0.03s stagger, `transform-origin: 50% 50% -0.5em` |
| Type | Signage logic. Display: Big Shoulders Display, Archivo at `wdth` 125 or Barlow Condensed for logistics, set at 8 to 16vw. Data: Martian Mono or JetBrains Mono with `tabular-nums`. Automotive: a geometric condensed look (Jost at weight 300 to 400 with `+0.12em` uppercase tracking) and a quiet grotesk body at 12 to 14px |
| Colour | Logistics: asphalt `#1B1D1F` or light concrete `#F2F2F2`, one high-chroma signal (signal yellow `#FFC400` or brand red `#F32735`) for routes and CTAs only, white plate panels for data. Automotive: near black `#0A0A0A` with one accent taken from the paint, used at tiny scale (a 2px line or a dot) |
| Hover and cursor | Hovering a hub on the map shows a chip with lanes, frequency and transit time. Fleet cards tilt 3 to 5deg (`perspective: 800px`) on `pointer: fine`. Automotive: drag to rotate a 360 view (a 36 to 72 frame image sequence or an R3F model with `OrbitControls` limited to the azimuth), with the cursor labelled "Drag" |
| Timing | Logistics: 0.5 to 0.8s, purposeful and quick, with long linear loops only for routes. Automotive: 1 to 1.6s, slow and weighty, with `expo.out` |
| Sections | Logistics: network hero. Then services by mode (road, sea, air, warehousing). Then how a shipment moves (horizontal journey: pickup, hub, customs, last mile). Then visibility (the tracking product with a real UI). Then sustainability (CO2 per tonne-km, fleet fuel mix). Then sectors. Then a three-step quote form. Automotive: the model. Then design details with hotspots. Then performance figures. Then a configurator. Then heritage. Then a test drive or showroom visit |
| Tracking | `cta_get_quote`, `quote_step_complete` (with `step`), `tracking_lookup`, `hub_hover`, `service_mode_select`, `cta_book_test_drive`, `configurator_change`, `brochure_download`, `dealer_locator_use` |
| Reduced motion | Route lines are drawn static. The horizontal journey becomes a vertical list of steps. Departure-board flips become plain text. The light sweep is skipped. The 360 view still works because the user drives it |
| Performance | Load map tiles after LCP (dynamic `import()` on idle). The 360 sequence is WebP at 60KB or less per frame, preloading the first 12 frames. Pause every loop when offscreen with `IntersectionObserver`. Cap DPR at 1.5 for R3F |
| Signature ideas | 1. Departure board: a split-flap board of the company's real scheduled lanes ("Rotterdam to Milan · 36h · daily"), fed from a JSON file and refreshed on load, flipping in as it enters view. 2. Tracking-first hero: the tracking field is the hero. A demo number plays a shipment's journey across the map, so the product is shown, not described. 3. Distance meter: scroll progress maps to the real length of their network, with a corner readout ("You have scrolled 1,240 of our 18,600 km"). Automotive: a light-tunnel colour picker where choosing a paint sweeps the studio light in that colour across the car |
| Avoid in this category | Trucks on a highway at sunset. Spinning globes with glowing arcs (borrowed from SaaS). Blue and orange template palettes. "Fast, Safe, Reliable" icon rows. Car configurators that block on a 40MB load. Speed lines and motion streaks on static elements |

Sources: [research/notes/recipes_batch1.md](../research/notes/recipes_batch1.md)

### SaaS, AI, software, developer tools

The feeling: watch it work. Specific, quick and honest. The product is the hero and the page proves it.

What the current winners do: they tell one task step by step (an AI orchestration page follows a single customer conversation through every decision), use mono labels beside a grotesk, choose warm paper neutrals (`#C8C0B6`, `#524A43`, peach `#FFB28C`) or deep tinted darks (`#0B191B` with acid green `#5EFF88`) instead of purple gradients and structure features as verbs ("See. Test. Act."). recent.design is full of agent UI: thinking states, agentic toasts, an agent reading and annotating plus streaming token concepts.

| Part | Recipe |
|---|---|
| Hero | 85 to 100dvh. A real product moment built from live React components, not a screenshot or video: an agent reads a document, highlights two lines, drafts an answer and shows its trace, looping every 6 to 9s. The headline states what it does in one line of eight words or fewer. Primary CTA "Start free" and secondary "Read the docs" or "Watch a 2 min demo". Developer tools add an install command block with a copy button directly under the headline |
| Scroll | Lenis with `lerp: 0.1` or native scroll for developer audiences (they notice). If using Lenis, set `syncTouch: false` and exclude code blocks and docs with `data-lenis-prevent`. One pinned "one task, step by step" story of 300 to 500vh, snapping to each step |
| Depth | Layered UI panels in `perspective: 1200px`: panels enter from `rotateX: 8` and `z: -80` to 0 over 0.6s. Behind the hero only, a quiet shader field (OGL or R3F noise at 0.1 to 0.15 opacity, paused offscreen). Everywhere else, flat and crisp |
| Image expansion | Product zoom: the product frame grows from scale 0.86 and `border-radius: 24px` to scale 1 and 12px as the surrounding copy fades. Then the camera pushes into one panel (`scale: 1` to `2.2` with `transform-origin` set to the feature's centre) to explain a detail then pulls back out on exit |
| Reveals | Crisp, not floaty: 0.4 to 0.6s with `cubic-bezier(0.2,0.8,0.2,1)`, `y: 12px`, 0.05s stagger. AI output streams at 30 to 60 characters per second with a block caret. At most one ScrambleText moment (0.6s) on a token-like label, never on headlines |
| Type | One grotesk with a matching mono: Geist with Geist Mono, Inter Display with JetBrains Mono, Instrument Sans with Commit Mono or Host Grotesk with Martian Mono. Headlines 48 to 88px, weight 500 (not 700), `-0.03em` tracking. Mono labels 12px uppercase at `+0.04em`. Code in the mono at 14px with `font-feature-settings: "liga" 0` |
| Colour | Leave the purple-to-blue gradient behind. Option A, warm paper: `#F4F1EC` base, `#181210` ink and one signal (peach `#FFB28C`). Option B, tinted dark: `#0B191B` base, `#0E1F22` cards, white text and one acid signal (`#5EFF88`) for links and states. Syntax highlighting uses the brand palette, not a stock theme |
| Hover and cursor | Feature cards run a 2s live mini demo on hover (the actual component in a scripted state), with tap to play on touch. Copy buttons morph to "Copied" over 0.2s. Keyboard hints (⌘K, `/` to search) are visible and work. No custom cursor |
| Timing | UI micro-interactions 150 to 250ms. Section reveals 400 to 600ms. Demo loops 6 to 9s with a 1s hold on the result |
| Sections | Hero with live demo. Then customer logos (real, monochrome, six at most). Then the pinned "how it works" single task. Then three or four capabilities, each with real UI. Then the API or integrations in code tabs (curl, TypeScript, Python). Then trust (security, compliance, uptime with a status link). Then a pricing summary. Then one customer story with a measured result. Then a changelog teaser. Final CTA |
| Tracking | `cta_start_free`, `cta_book_demo`, `copy_install_command`, `docs_click`, `pricing_view`, `plan_select`, `demo_step_view` (with `step`), `code_tab_switch`, `changelog_open`, `status_page_click` |
| Reduced motion | Demo loops show their final state with a "Play demo" button. Streaming text appears at once. Panels appear without rotation. The shader becomes a static gradient image |
| Performance | The hero demo is DOM and adds 40KB of JS or less, hydrated with `next/dynamic` after LCP text paints. Shaders pause offscreen, with DPR capped at 1.5. INP under 200ms. Code blocks are highlighted on the server (Shiki), not in the client |
| Signature ideas | 1. Trace everything: every AI answer on the marketing site (demo, FAQ, search) can expand to show its sources and steps, so the site behaves like the product it sells. 2. Ship pulse: a contribution-style strip in the hero built from real changelog dates ("shipped 14 things in November"), each cell linking to its entry. 3. Bring your own input: paste a URL, snippet or file and get a real rate-limited result inline, with no sign-up for the first try. Developer tools: a terminal hero that replays real CLI output recorded as JSON frames, including the real timings |
| Avoid in this category | Purple-to-blue mesh gradients. Glowing orb or sphere heroes. Bento grids of identical icon cards. "AI-powered" badges on everything. Fake dashboards full of lorem numbers. Floating 3D glass shapes. Logo walls of 40 logos. Typewriter headline effects. Dark mode with pure `#000` and grey text below 4.5:1 contrast |

Sources: [research/notes/recipes_batch1.md](../research/notes/recipes_batch1.md)

### Finance, fintech, crypto, insurance

The feeling: calm control. Numbers you can trust and motion that never feels like a slot machine.

What the current winners do: editorial serif headlines at large sizes (a personal finance app sets IBM Plex Serif at 120px over Plex Sans at 22px on grey `#C3C3C3` with vermilion `#DC4523` and ink blue `#222991`), product actions shown working ("Drag and record", "Dictate and record"), analytics with real figures and booking calendars inline rather than "Contact us". recent.design fintech items centre on physical money metaphors (a rotating money stack, a 3D coin, a stock gift capsule) and visible security (transfer security checks, wallet send flows).

| Part | Recipe |
|---|---|
| Hero | 90 to 100dvh. Product truth: a card, phone or quote panel rendered in DOM (or R3F for a card) performing one real action (send, approve, claim, insure) while the amounts update. The headline states the outcome in plain words. Rates and fees are visible above the fold with an "as of" date. Required risk or regulatory lines sit in the hero at readable size, never animated in late |
| Scroll | Lenis with `lerp: 0.08 to 0.1`. One pinned "how money moves" flow of 200 to 300vh. No scroll-jacked number theatre |
| Depth | A physical card in R3F (`MeshPhysicalMaterial` with `clearcoat: 1`, `roughness: 0.35` and `iridescence: 0.2` only for a premium tier) tilts ±8deg with the pointer (`lerp 0.1`) and turns `rotationY` 0 to π over the scroll to show the back. Insurance uses coverage layers (home, contents, liability) stacked as translucent planes that separate as you scroll |
| Image expansion | Statement expansion: one transaction or policy row expands into its full detail page with a Motion `layoutId` shared element (`type: "spring", stiffness: 300, damping: 30`). The row is the thumbnail and the detail is the hero; the move should feel like opening a drawer |
| Reveals | Odometer numbers: each digit column translates `yPercent` to its value over 0.8s with `power3.out`, offset 0.04s per column, using `tabular-nums`. Lines rise 0.7s with `cubic-bezier(0.22,1,0.36,1)`. Charts draw left to right once over 1.2s (`stroke-dashoffset`), then stay put |
| Type | Editorial serif for headlines: IBM Plex Serif, Newsreader, Instrument Serif or Fraunces with the `opsz` axis at 72 or more. A neutral sans for UI and body: IBM Plex Sans, Inter or Geist. Amounts in the sans with `tabular-nums`, with the currency symbol at 0.6em, raised. Headlines 56 to 120px. Body 18 to 22px, because finance readers read |
| Colour | Leave navy with gold and neon on black behind. Use paper greys (`#C3C3C3`, `#E1E1E1`), ink `#1C1C1C` and one decisive colour such as vermilion `#DC4523` or ink blue `#222991`. Never rely on red and green alone for gains and losses: pair them with plus and minus signs and arrows. Crypto can go dark, but tinted (`#0D0F14`), with a single chain colour |
| Hover and cursor | Chart hover snaps a tooltip to the nearest data point with the exact value and date. Fee and savings calculators use sliders that update the result on every input (no submit button). The card tilts only on `pointer: fine`. Every number with a footnote shows its source on hover or tap |
| Timing | 0.3 to 0.7s. Springs are critically damped (no overshoot on money). Nothing loops near amounts |
| Sections | Hero action. Then proof (licence and regulator, deposit protection, audits, real customer numbers). Then how money moves (pinned flow). Then plain fees and pricing as a table. Then a calculator. Then security (what happens if you lose your card, 2FA, audit links). Then customer stories. Then help and FAQ. Then open account or download. Insurance adds a 60-second quote, "covered" and "not covered" side by side and a claim timeline. Crypto adds contract addresses with copy buttons, audit reports and a risk warning |
| Tracking | `cta_open_account`, `cta_get_quote`, `calculator_use`, `calculator_result_view`, `pricing_view`, `fee_table_expand`, `security_section_view`, `app_store_click`, `claim_start`, `wallet_connect_click`, `contract_address_copy`, `faq_open` |
| Reduced motion | Odometers show final values. The card is a static front image. Flows step through with Next and Back buttons. Charts render complete |
| Performance | The R3F card is 300KB or less with KTX2 textures and a PNG fallback, mounted after LCP. Calculators run client-side with no network round trip. Legal and risk text is real HTML (not images), at 4.5:1 contrast or better |
| Signature ideas | 1. Month in motion: scroll through one sample customer's month and watch transactions fly into categories and budgets, with the real app UI doing the sorting. 2. Fee receipt: every price is shown as an itemised receipt that prints downward (`clip-path: inset(0 0 100% 0)` to `inset(0 0 0% 0)` with a perforated SVG edge), set against a typical bank's receipt for the same month. 3. Claims clock for insurers: their real median time from claim to payout, shown as a running clock beside a timeline of a real (anonymised) claim. Crypto: a proof-of-reserves panel that reads the latest block height and reserve ratio on load |
| Avoid in this category | Navy and gold. Raining 3D coins. Neon crypto gradients on black. Stock photos of smiling people holding phones. "Banking reimagined" headlines. Hockey-stick growth illustrations. Testimonials without names or sources. Fees hidden in footnotes. Sign-up dark patterns. Risk warnings that animate away |

Sources: [research/notes/recipes_batch1.md](../research/notes/recipes_batch1.md)

### Agency, studio, freelancer, portfolio

The feeling: a confident point of view you can play with. The work comes first and the personality lives in the details.

| Part | Recipe |
|---|---|
| Hero | No autoplay showreel. Studio name or one-line position set at `clamp(3.5rem, 11vw, 12rem)`, `line-height: 0.9`, `letter-spacing: -0.04em`. One live element beside it: the newest project in a small frame (`width: 26vw`, `aspect-ratio: 4/5`) that grows into the first case study on scroll. Characters rise from `yPercent: 110` over 0.9s, `power4.out`, 0.03s stagger. Preloader only on the first visit (`sessionStorage` flag), driven by real asset progress and capped at 1.2s |
| Scroll | Lenis with `lerp: 0.1`. At most one horizontal section (selected work), pinned with `end: () => "+=" + (track.scrollWidth - innerWidth)` and `scrub: 0.6`. Everything else scrolls vertically |
| Work index | List and grid views with a toggle. Switch with GSAP Flip: `Flip.from(state, { duration: 0.7, ease: "power3.inOut", absolute: true, stagger: 0.02 })`. In list view a 480px preview follows the pointer using `gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" })` |
| Page transitions | The clicked thumbnail becomes the case study hero: Flip or the View Transitions API with a shared `view-transition-name`, 0.8s `expo.inOut`. Fallback is a 0.3s crossfade. Back navigation reverses the same morph |
| Reveals | Case study copy in masked lines (0.9s, `cubic-bezier(0.16,1,0.3,1)`, 0.08s stagger). Images open with `clip-path: inset(0 0 100% 0)` to `inset(0 0 0% 0)` over 1.1s. Metadata (year, role, stack) fades in 0.2s after the title |
| Type | One expressive display face (a grotesk with a width axis or a sharp contemporary serif) plus a mono for metadata at 11 to 12px uppercase with `0.08em` tracking. Body 16 to 18px at 1.5. Never more than two families |
| Colour | One ink, one paper and one accent used on under 5% of the surface (recent winners run a single hex such as `#FF5610` or a two-colour pair such as `#06285A` with `#FD8636`). Light and dark mode switch with a circular `clip-path: circle()` reveal from the toggle over 0.6s |
| Hover and cursor | Keep the native cursor. A small label ("View", "Play", "Drag") scales from 0 to 1 in 0.25s over project media only. Magnetic pull on one or two primary buttons at most (strength 0.25 to 0.35, return `elastic.out(1, 0.4)` over 0.8s). Link underlines draw left to right in 0.25s |
| Timing | Intro under 1.8s including preloader. Micro interactions 0.2 to 0.4s. Page morphs 0.6 to 0.9s |
| Sections | Statement hero, 4 to 6 selected projects (not 20), capabilities as a plain list with outcomes, process or manifesto in one screen, playground or lab, clients and quotes with names and roles, notes or journal, contact with the real email visible plus availability ("Booking from March") and a footer with the studio's local time |
| Tracking | `cta_start_project`, `case_study_open`, `work_view_toggle`, `email_copy`, `playground_interact`, `availability_view`, `cv_download` |
| Signature ideas | 1. Brief builder: the visitor picks project type, budget band and timeline and the work index reorders to the closest matches, then the contact form arrives pre-filled. 2. Live studio signals pulled from a CMS: local time, "currently building" line, last shipped date and open slots this quarter. 3. The playground is the proof: the studio's best experiment sits on the home page as a toy (a small game, a physics type toy or a shader the visitor can tune), with case studies one click away |
| Avoid in this category | Outlined giant manifesto text; infinite logo marquees; "We craft digital experiences" headlines; full-screen cursor blobs with `mix-blend-mode: difference` on everything; silent showreel heroes with no context; "(01) (02)" labels on every section; bento grids of services; badges for awards the studio never won |
| Reduced motion | Lenis off, Flip durations set to 0, horizontal work becomes a vertical stack, no preloader, page morph becomes an instant swap |
| Performance | Case study video as poster plus `preload="none"`, played by IntersectionObserver. Hover previews as 480px WebM under 600 KB. The hero is text so LCP depends on the display font: preload a subset WOFF2 with `font-display: swap`. Playground loads with `next/dynamic` (`ssr: false`) after `requestIdleCallback` |

Sources: [research/notes/recipes_batch2.md](../research/notes/recipes_batch2.md)

### Fashion, retail, streetwear, beauty products

The feeling: flicking through a lookbook you can shop from. Editorial first, yet the product is never more than one tap away.

| Part | Recipe |
|---|---|
| Hero | Campaign photo or a 6 to 10s loop at `100svh` with the season or drop name as the only large type. Two or three shoppable hotspots on the look open a side drawer, not a new page. For drops: a countdown in tabular numerals driven by server time that flips to "Live" and swaps the CTA |
| Scroll | Lenis (`lerp: 0.1`) on campaign and editorial pages only. Native scroll on listing, product, bag and checkout pages so filters and long grids stay instant |
| Product grid | 2 columns on mobile, 3 to 4 on desktop. Hover swaps to the second image with a 0.35s crossfade or scrubs 3 to 5 frames on pointer x. Quick add sizes slide up in 0.2s. A density toggle (2, 4 or 8 per row) re-flows with Flip in 0.5s `power2.inOut` |
| Product page | Image stack on the left with sticky details on the right (`position: sticky; top: 96px`). On mobile a horizontal `scroll-snap-type: x mandatory` gallery with a "3 / 7" counter. Colourway swap uses a View Transition of 0.35s on the main image. Tap opens full-screen zoom with pinch |
| Bag | Drawer from the right in 0.45s `cubic-bezier(0.32,0.72,0,1)`. The product thumbnail flies to the bag icon with Flip over 0.6s. A designed empty bag state with a short line and two suggestions |
| Reveals | Shop pages barely move. Editorial chapters use `clip-path: inset(100% 0 0 0)` to `inset(0)` over 1s `power3.out`, captions fade 0.6s with a 0.2s delay |
| Type | Fashion and streetwear: condensed or extended grotesk headlines in caps at 10 to 14vw for campaigns, UI at 11 to 13px uppercase with `0.04em` to `0.1em` tracking. Beauty: refined serif display with a clean sans. Prices always in tabular numerals |
| Colour | Photography carries the colour. UI uses two neutrals (ink with bone or black with white as on recent streetwear winners). One seasonal accent sampled from the campaign is stored in `--season` and swapped per drop |
| Hover and cursor | Image swap on hover, 0.25s underline draw on links, a "+" cursor label over shoppable hotspots and "Drag" over carousels. No magnetic product cards |
| Timing | Shop interactions 0.15 to 0.35s. Editorial moments 0.8 to 1.2s |
| Sections | Campaign hero, new-in rail, editorial chapter (lookbook), categories, bestsellers with ratings, material or ingredient story, community wear with real handles, stores and stockists, drop alerts sign-up. Beauty adds a shade finder, a routine builder and an ingredient glossary |
| Tracking | `drop_reminder_set`, `look_hotspot_open`, `quick_add`, `size_select`, `add_to_bag`, `shade_match_complete`, `wishlist_add`, `checkout_start` |
| Signature ideas | 1. The archive as an object: past collections as a shelf of book spines or a garment rail the visitor drags through, each opening its lookbook. 2. Material in the hand: the hero fabric as an R3F plane with vertex displacement that ripples under the pointer like cloth, next to macro photography of the weave or the formula texture. 3. Drop ritual: a waitlist that shows queue position, a countdown the server controls and a sold out state that turns into a gallery of how people wore it. For fragrance, a scroll through top, heart and base notes as layers with a guided scent quiz at the end |
| Avoid in this category | Stock theme layouts with a scrolling announcement bar; full-site WebGL that slows listing pages; "Shop now" on every block; a discount pop-up in the first second; autoplay carousels; pastel gradient blobs for beauty; fake scarcity timers; plastic-looking AI model photos |
| Reduced motion | Hotspots shown as static labels, cloth plane replaced by a still image, bag fly animation becomes a 0.15s fade, density toggle swaps without Flip |
| Performance | `next/image` with correct `sizes` for each column count, AVIF first, `priority` only on the hero image. Keep INP under 200ms on filters and add to bag with optimistic UI. WebGL only on campaign pages, lazy loaded with `dpr={[1, 1.5]}`. `Product` and `Offer` schema on every product page |

Sources: [research/notes/recipes_batch2.md](../research/notes/recipes_batch2.md)

### Health, clinic, dental, wellness, fitness

The feeling: calm, competent and human. You feel looked after before you book.

| Part | Recipe |
|---|---|
| Hero | Real practitioners or the real rooms, never stock smiles. A short promise, the next free slot pulled live ("Next appointment: Tue 10:40") and one primary CTA "Book". Optional 8 to 12s muted video with `poster`, settling from scale 1.05 to 1 over 2s. Fitness: the club's own footage and a type animation that responds to viewport width |
| Scroll | Lenis with `lerp: 0.1` on marketing pages. Native scroll inside booking, forms and the timetable. Never pin anything inside a booking step |
| Treatment explainer | One pinned explainer per key treatment (pin for 200 to 300vh, `scrub: 0.5`) that walks through 3 to 4 steps with an illustration or R3F model (tooth, joint, spine) that rotates or opens in section. Each step has a plain-language caption under 25 words |
| Trust | Registration numbers, qualifications, languages spoken, review source and date, price ranges and insurance accepted all visible without a click. Practitioner cards with photo and "Book with this practitioner" |
| Reveals | Soft fades only: `opacity: 0 to 1`, `y: 16 to 0`, 0.6 to 0.8s `power2.out`, 0.06s stagger. No masks or scrambles on medical information |
| Type | Humanist sans for body at 17 to 18px, `line-height: 1.6`. Display in a soft serif (clinics, wellness) or a tight heavy grotesk (fitness) at `clamp(2.5rem, 6vw, 5.5rem)`. Tabular numerals for prices and times |
| Colour | Clinics: warm off-white base (around `#F7F6F2`) rather than pure white glare, deep ink and one calm accent (a clear blue such as `#218AFF` or sage). Wellness: earth tones (clay, sand, olive). Fitness: one loud accent on black (a yellow such as `#FFE000`). Text contrast at least 4.5:1, 7:1 for older audiences |
| Hover and cursor | Native cursor only. Buttons fill in 0.2s. Visible focus rings (`outline: 2px solid; outline-offset: 2px`). Touch targets at least 44 by 44px |
| Timing | Everything 0.2 to 0.6s. Motion is reassurance, not spectacle. Explainer scrubs follow the scroll with no extra easing lag |
| Sections | Hero with booking, care by concern (named the way patients search, not internal service names), how a visit works in 3 to 4 steps, practitioners, results with consent, prices and insurance, reviews, FAQ, location with parking and step-free access, urgent care note, booking. Fitness adds timetable, class types, coaches, memberships and a free trial |
| Tracking | `cta_book_appointment`, `booking_step_complete`, `treatment_view`, `practitioner_profile_open`, `price_view`, `call_click`, `directions_click`, `quiz_complete`, `timetable_filter`, `trial_signup` |
| Signature ideas | 1. Inside the treatment: scroll from a smile down into the crown material or from posture to a single vertebra, narrated in plain words so the patient understands what they are paying for. 2. "Your first visit" minute by minute: photos of the actual rooms, who you meet, how long each part takes and what it costs, written to lower anxiety. 3. Live capacity: next slots per practitioner and a fill bar on each class in the timetable ("4 places left") from real booking data. For wellness practices, a short constitution or goal quiz that ends in a suggested plan with a booking button |
| Avoid in this category | Stock models in white coats; tooth or heart icons in blue circles; three-slide promo hero sliders; chatbot pop-ups on load; gradient blob backgrounds; "Your health is our priority"; hidden prices; medical claims without a source; heavy WebGL on phones |
| Reduced motion | Pinned explainer becomes stacked steps with still images. Hero video replaced by its poster with a play button. Type animation off |
| Performance and privacy | Booking widget behind a facade that loads on first interaction. No third-party trackers on condition or treatment pages without consent (health data is a special category under GDPR and covered by HIPAA in the US). LCP under 2.0s on 4G. `MedicalClinic`, `Dentist`, `Physician` or `HealthClub` schema with opening hours |

Sources: [research/notes/recipes_batch2.md](../research/notes/recipes_batch2.md)

### Education, courses, coaching

The feeling: curiosity, then clarity. The site teaches you something in the first 30 seconds.

| Part | Recipe |
|---|---|
| Hero | The outcome in the learner's words plus a live sample: a 20 to 40s lesson clip, a one-question exercise or a self-assessment gauge. No laptop stock photo. CTA pair: "Try a free lesson" and "See the syllabus". Headline lines rise 0.9s `cubic-bezier(0.22,1,0.36,1)` with 0.1s stagger |
| Scroll | Lenis with `lerp: 0.1` on marketing pages. Native scroll on syllabus, lesson and article pages where people read and search with Ctrl+F |
| Curriculum | Modules as colour-coded cards, one hue per subject or level. Accordion syllabus showing lesson count and total hours per module. A progress line fills as the syllabus scrolls (`scaleX: 0 to 1`, `scrub: true`, `transform-origin: left`) |
| Proof | Outcomes as numbers with a date and source, student work in a real gallery, instructor credentials and a short unedited clip of the instructor teaching |
| Reveals | Diagrams draw themselves (SVG `stroke-dashoffset` from path length to 0, 1.2s `power2.inOut` or scrubbed to scroll). Key terms get a marker swipe (`background-size: 0% 40%` to `100% 40%`, 0.6s) when they enter |
| Type | Body 18px, `line-height: 1.6`, measure 60 to 72ch. Display with character: a rounded or slab face for schools and young learners, an editorial serif for universities and coaching. Clear H2 and H3 steps for scanning |
| Colour | A subject colour system of 4 to 6 hues at matched lightness (OKLCH L 0.72 to 0.78, C around 0.12) on a calm neutral. Coaching uses one warm accent. Dark text on the hues must pass 4.5:1 |
| Hover and cursor | Cards lift 4px with a shadow change in 0.2s. Module cards flip in 0.5s to show "what you will be able to do". No cursor effects |
| Timing | 0.3 to 0.8s for interface motion. Diagram draws up to 1.5s |
| Sections | Hero with a sample, who it is for and who it is not for, outcomes, curriculum, format (live, self-paced or cohort with dates), instructor, student work and testimonials, price with payment plans and refund terms, FAQ, free resource, final CTA with the next start date |
| Tracking | `free_lesson_start`, `syllabus_expand`, `cohort_date_select`, `pricing_view`, `checkout_start`, `lead_magnet_download`, `quiz_complete`, `discovery_call_book` |
| Signature ideas | 1. Teach in the hero: a 60-second interactive micro lesson (drag, choose, see the result) built on the course's own method, so the visitor feels the teaching before reading about it. 2. Learning path map: the syllabus drawn as a route where each stop is a module and the line draws on scroll; hovering a stop shows the skill it unlocks. 3. The teacher's own tool as the interface: a notebook that opens page by page with hand drawings and margin notes or a self-assessment that returns a shareable score page. For coaching, dated diary entries from real clients across the programme weeks |
| Avoid in this category | Graduation caps and laptops; fake "enrolment closes in 00:14:59" timers; income screenshots; walls of 40 testimonials; "Unlock your potential"; long sales letters with yellow highlighter; feature bento grids; autoplay video sales letters |
| Reduced motion | Diagrams shown fully drawn, path map static, card flips become instant reveals, marker swipes shown as plain highlights |
| Performance and access | WCAG 2.2 AA as a minimum (public schools and universities are often legally bound to it). Captions and transcripts on every video. Video embeds behind a lightweight facade. `Course`, `CourseInstance` and `Event` schema with start dates and price |

Sources: [research/notes/recipes_batch2.md](../research/notes/recipes_batch2.md)

### Travel, hotel, tourism, events

The feeling: you can already sense the place (its light, sound and temperature) and booking takes no effort.

| Part | Recipe |
|---|---|
| Hero | Full-bleed `100svh` footage of the place at golden or blue hour, a 10 to 15s loop settling from scale 1.06 to 1 over 2.2s. Ambient sound off by default with a visible toggle. A booking bar (dates, guests and "Check availability") sits at the bottom of the first screen and shrinks into a sticky pill on scroll (height 64 to 48px, 0.3s). Events: dates, venue and headline acts are the hero |
| Scroll | Lenis with `lerp: 0.08 to 0.1` for hotels and expeditions. Events can run faster (`lerp: 0.12`). Native scroll inside the booking engine |
| Day at the property | One pinned section (250 to 300vh) where the light moves from dawn to night with scroll: either a gradient overlay tween or a short video scrubbed by `currentTime` (encode with a keyframe every frame, clip under 6s). Copy changes by hour ("07:00 swim", "13:00 lunch on the terrace") |
| Rooms | Cards with real floor area, bed type and view. Image expansion from `clip-path: inset(10% 12% round 16px)` to `inset(0% 0% round 0px)` with `scrub: 1`. The gallery opens full screen with swipe and a counter |
| Maps | Region or route maps in SVG. The route draws on scroll (`stroke-dashoffset`, `scrub: 0.8`). Markers pop in 0.4s `back.out(1.6)`. A "Getting here" block lists travel times from the nearest airport and station |
| Reveals | Masked line rise (1 to 1.2s, `cubic-bezier(0.22,1,0.36,1)`, 0.1s stagger). Image parallax at `yPercent: -6 to -10` with `scrub: 1` on two or three images per page, not all |
| Type | Hotels: an elegant serif display with small caps labels at `0.12em` tracking. Tourism boards: a sturdy sans in a full design system. Events: an expressive poster face where distortion and variable axes are welcome |
| Colour | Sample from the place: polar navy `#1F2A44` with snow `#E9E7E1`; coast in sand, lime wash and sea teal; alpine in slate and pine. Events use a two-colour poster scheme (such as paper `#F1EDE4` with night `#110D19`) plus one hot accent |
| Hover and cursor | Room cards scrub through 3 to 4 photos on pointer x. "Drag" cursor label on galleries. On event sites, hovering a lineup name plays a short muted clip of the artist |
| Timing | Hotels slow: 0.8 to 1.4s. Events quicker: 0.4 to 0.7s, with beat-timed moments allowed on the lineup |
| Sections | Hero with booking, story of the place, rooms and suites, dining, experiences, a day at the property, wellness, location and getting here, seasonal calendar, reviews and press, offers, booking. Tourism boards add search with filters, routes, a regions map and a trade and media hub. Events add lineup, schedule, ticket tiers, venue map, travel and stay, accessibility, FAQ and an archive of past editions |
| Tracking | `booking_widget_open`, `availability_check`, `room_view`, `offer_click`, `itinerary_download`, `map_marker_open`, `ticket_tier_select`, `lineup_artist_open`, `add_to_calendar`, `newsletter_signup` |
| Signature ideas | 1. Local identity as the system: the postcode, coordinates, altitude or tide table becomes the type motif and live data on the page (temperature now, sunset today, sea temperature at the jetty). 2. The event's own medium becomes the effect: thermal footage and a wordmark that melts in heat for a festival in a power station, lineup posters dealt from a pile, a waveform for a jazz weekend, a projector flicker for a film festival. 3. Plan your stay: pick interests and length and get a day-by-day itinerary built from the property's real experiences with bookable add-ons, a shareable link and a PDF |
| Avoid in this category | A drone shot over the pool with "Welcome to paradise"; a booking engine iframe that looks like another site; five-photo autoplay sliders; review widget clutter; parallax on every image; "Discover, Explore, Experience" as nav labels; stock couples toasting; prices that hide fees until checkout |
| Reduced motion | Day cycle becomes four labelled stills. Hero video replaced by its poster with a play button. Map routes shown fully drawn. Booking pill appears without the shrink animation |
| Performance | Hero video at 1080p max and under 3 MB (AV1 or H.265 with an H.264 fallback, `preload="metadata"`), 720p for phones. Booking engine behind a facade that loads on first interaction. `Hotel`, `LodgingBusiness`, `TouristDestination` or `Event` schema. Multi-language with `hreflang` |

Sources: [research/notes/recipes_batch2.md](../research/notes/recipes_batch2.md)

### Local services: salon, repair, cleaning, legal, accounting

The feeling: a tidy shopfront you can walk into from your phone. Clear, warm and quick, with one or two crafted details that prove someone cares.

| Part | Recipe |
|---|---|
| Hero | Not full screen. On a 360 x 740 phone the H1, the trust line and all three actions (Call, WhatsApp and Book) sit above the fold. H1 names the service and the place in plain words ("Same-day boiler repair in north Leeds"). One real photo of the team or the work, 4:5 on mobile and 3:2 on desktop, served by `next/image` with `priority` and `fetchpriority="high"`. Under the H1 a live availability chip ("Next free slot: today 3:40pm") fed by the booking system, with a 6px status dot that pulses from scale 1 to 1.6 and opacity 0.6 to 0 over 2s. Text settles with a 12px rise over 0.45s, `cubic-bezier(0.22,1,0.36,1)`. It is finished by 600ms |
| Scroll | Native scroll. No Lenis on touch devices and none on desktop either unless the brand is a premium salon, then `lerp: 0.12` at most. People scan these pages fast and want the phone number, not a ride. Set `scroll-padding-top` to the sticky header height so anchor links land cleanly |
| Action bar | Mobile bottom bar, 64px tall plus `env(safe-area-inset-bottom)`, with Call, WhatsApp and Book as equal thumb targets (minimum 48px). It appears once the hero CTAs leave the viewport (IntersectionObserver), sliding `y: 100%` to `0` over 0.28s with `cubic-bezier(0.32,0.72,0,1)`. It hides when the footer contact block is in view so it never doubles up. WhatsApp links use `https://wa.me/<number>?text=` with a prefilled message naming the page the visitor came from |
| Reveals | CSS scroll-driven animation only, zero JS: `animation-timeline: view(); animation-range: entry 0% entry 35%`, opacity 0 to 1 and `translateY(16px)` to 0. Wrap in `@supports (animation-timeline: view())` so older browsers simply show content. Proof numbers (rating, jobs done, years) count up once over 0.8s with `power2.out` and `font-variant-numeric: tabular-nums` |
| Proof of work | Before and after slider for cleaning, repair and salon: a draggable handle built with Motion `drag="x"` and `dragConstraints` on the frame, driving `clip-path: inset(0 calc(100% - var(--x)) 0 0)` on the after image. Keyboard support with arrow keys in 5% steps and `role="slider"` |
| Type | One display face with character for headings and a plain, highly legible body. Free pairs: Bricolage Grotesque with Figtree (repair, cleaning), Instrument Serif with Onest (salon, beauty), Newsreader with Public Sans (legal, accounting). H1 `clamp(2.25rem, 5vw + 1rem, 4.25rem)`, body 17px to 18px at 1.5 line height. The phone number is set large in tabular numerals and is always a `tel:` link |
| Colour | Take the brand colour from the real world: the van livery, the salon interior, the firm's stationery. Base `#F7F5F0`, ink `#16181D`, one accent reserved for actions only so the eye learns "this colour means tap". All action text at 4.5:1 or better. Legal and accounting lean to deep ink green or oxblood on paper; cleaning leans to a crisp single blue or green on white; salons can carry one confident fashion colour (a lilac like `#9678D3` works when the interior backs it up) |
| Hover and cursor | No custom cursor. Buttons press to `scale(0.97)` in 0.12s and lift `translateY(-2px)` with a soft shadow on hover. Service cards zoom their image to 1.04 over 0.6s. Everything interactive has a visible `:focus-visible` ring 2px offset |
| Timing | Every UI response under 300ms. Hero entrance complete by 600ms. Targets on a mid-range phone over 4G: LCP under 2.0s, INP under 200ms, CLS under 0.05 |
| Sections | Hero with the three actions and availability; trust strip (live review rating with source, years trading, licence or regulator number, insured, average response time); services with honest "from" prices and durations; proof (before and after or a work gallery); how it works in three steps; area served with checker; reviews from the real source within its terms (Google forbids storing review text; see [strategy.md](strategy.md#46-reviews-on-the-site)); the team with faces and first names; FAQs with the answer in the first sentence (`FAQPage` markup optional: no rich result since 7 May 2026); booking embed or form with no more than four fields; footer with name, address, phone, hours and an "open now" state |
| Signature ideas | 1. Living header: opening hours computed in the business time zone change the top line on their own ("Open now, closes 6pm" or "Closed, first slot tomorrow 9am"). 2. Area checker: type a postcode or suburb and get an instant answer with a real arrival window ("Yes, we cover NW3. Usual arrival 45 to 90 minutes"). A "No" answer offers a referral instead of a dead end. 3. Quote in three taps, shaped by the trade: rooms and frequency for cleaning, service and hair length for salons, turnover band and entity type for accountants. The estimate drops straight into the prefilled WhatsApp message or the booking form |
| Avoid in this category | Hero sliders; stock handshake and headset photos; "Welcome to our website"; chat widgets that open on load; full-page preloaders; smooth scroll hijack on mobile; abstract 3D blobs and purple mesh gradients; review badges with no link to the source; quote forms with ten fields; autoplay video heroes on mobile data; cookie banners that cover the call button |
| Tracking | `cta_call_click`, `cta_whatsapp_click`, `sticky_bar_click`, `booking_start`, `booking_complete`, `area_check_submit`, `area_check_result` (covered true or false), `quote_estimate_complete`, `review_source_click`, `directions_click` |
| Reduced motion and performance | Under `prefers-reduced-motion: reduce` the status dot stops pulsing, reveals and counters show their final state and the action bar appears without sliding. No animation library loads above the fold; Motion is imported only inside the before and after component with `next/dynamic`. Home page JS budget about 120 KB gzipped. Two font files at most, one preloaded, `font-display: swap`. `LocalBusiness` schema with `openingHoursSpecification` and `areaServed` |

**What the best local sites do now:** they look like a small, confident brand rather than a template. ALICE Hair & Art keeps a two-colour palette (`#F5F5F5` and `#121212`), a centred menu and an art gallery that makes the salon feel like a studio. Una runs a horizontal lookbook and one lilac brand colour. The strong law firm sites lead with people and plain language and push area-specific landing pages for search.

Sources: [research/notes/recipes_batch3.md](../research/notes/recipes_batch3.md)

### Non-profit, community, NGO

The feeling: one person, then the scale, then your part. Honest, warm and urgent without guilt.

| Part | Recipe |
|---|---|
| Hero | Start with one named person or place (with consent and their own words), not a crowd collage. Full-height `100svh` documentary photo or a muted 6 to 10s loop under 1.5 MB with a poster frame. H1 says the change in plain words. Under it a live outcome counter ("4,182 families with clean water this year") read from a daily JSON endpoint and set in tabular numerals. The Donate button lives in the header on every page and never moves. The photo settles from scale 1.06 to 1 over 1.6s while the headline lines rise |
| Scroll | Lenis on desktop with `lerp: 0.1`, off on touch. One pinned story chapter per page at most. Story chapters can run horizontally on desktop (pin the section, `x: -(trackWidth - innerWidth)`, `scrub: 0.8`) and fall back to vertical stacks under 900px |
| Scale reveal | The "one becomes many" moment: a pinned section (`end: "+=150%"`, `scrub: 0.6`) where a single highlighted dot multiplies into the real number. Under 5,000 items use a canvas 2D grid; above that use R3F `instancedMesh` with one instance per 10 people and a clear legend. The highlighted dot stays visible so the person from the hero is never lost in the crowd |
| Image expansion | Documentary photos open from `clip-path: inset(10% 14% round 16px)` to `inset(0% 0% round 0px)` with `scrub: 1`. Captions always carry place, date and photographer credit |
| Reveals | Masked line rise, 0.9s, `cubic-bezier(0.22,1,0.36,1)`, 0.08s stagger. Hand-drawn marks (an underline, a circled figure, a margin note) drawn with SVG `stroke-dashoffset` over 1.2s when in view, which gives a human trace without illustration clutter. Counters run 1.2s with `power2.out` |
| Donate flow | Amount tiles translate money into real outcomes ("£30 buys a school kit"), with an honest default in the middle tier. One-off and monthly toggle uses Motion `layout` on the pill (`type: "spring", stiffness: 500, damping: 40`). Apple Pay and Google Pay first. No pre-ticked boxes, fees shown before payment. Appeals show a progress bar that fills on load over 1s |
| Type | Editorial serif for headlines with a humanist sans for reading. Free pairs: Fraunces (use the `opsz` axis) with Public Sans, Newsreader with Source Sans 3, Instrument Serif with Inter Tight. H1 `clamp(2.5rem, 5vw + 1rem, 5.5rem)`. Pull-quotes from the people served at 1.6rem to 2.4rem, in their own words, never paraphrased into charity voice |
| Colour | Grounded neutrals taken from the place and its materials, for example earth `#191405` on paper `#F8F0EB`. One action colour that belongs to the organisation and appears nowhere except Donate and key CTAs. Avoid alarm red for urgency; urgency comes from the copy and the deadline |
| Hover and cursor | No custom cursor. Photos reveal the caption and credit on hover or focus. Story cards lift 4px over 0.3s. Audio testimony uses press and hold to play with a live waveform, which makes listening a choice rather than an autoplay |
| Timing | Reveals 0.6 to 0.9s, story moments scrubbed, the donate UI always under 200ms. The emotional parts can breathe; the giving part must feel instant |
| Sections | Hero (one person plus live counter); the problem in one number; how change happens (three or four steps, each with a real photo); story chapter (pinned or horizontal); where the money goes (stacked bar of audited spend that grows in on scroll); impact map; ways to help (give, fundraise, volunteer, partner); transparency (annual reports list, governance, registered charity number); newsletter; footer |
| Signature ideas | 1. Impact receipt: after a gift, an animated receipt shows what that amount does and when the donor will hear back, with a shareable card generated by `next/og`. 2. Field log: timestamped updates from teams on the ground (photo, place, date, one line) as a living feed, so the site proves activity every week. 3. Find your dot: the scale grid lets a returning donor find the dot their gift funded, tied to their donation reference |
| Avoid in this category | Guilt imagery of suffering children; stock smiling-volunteer photos; "Make a difference today" headlines; donation pop-ups on load; news carousels; walls of partner logos; dark patterns such as pre-ticked monthly giving or hidden fees; parallax on every photo; abstract gradient heroes that could belong to any cause |
| Tracking | `donate_open`, `donate_amount_select`, `donate_frequency_toggle`, `donate_complete` (value and frequency), `impact_story_complete`, `audio_testimony_play`, `volunteer_signup`, `fundraise_start`, `report_download`, `newsletter_signup`, `receipt_share` |
| Reduced motion and performance | The R3F scale scene loads with `next/dynamic` and `ssr: false` only when its section nears the viewport, with a static SVG fallback. Under reduced motion the grid appears at its final count, counters show final values, the horizontal chapter becomes a vertical stack and Lenis is disabled. Many supporters use older phones: initial JS budget about 170 KB gzipped and hero video skipped on `saveData` |

**What the best non-profit sites do now:** restraint. Fundación Rosalía pairs a minimal editorial layout with handwritten traces so the mission, not the design, leads. RadiatingHope stays black and white and puts impact, stories, a timeline and an annual reports list on the home page. The AMES Foundation recruiting microsite is a single horizontal journey with sound, built around one goal (guardian memberships). Coffee Foundation proves a cause can be bold, colourful and funny when its voice is real.

Sources: [research/notes/recipes_batch3.md](../research/notes/recipes_batch3.md)

### Personal brand, creator, influencer

The feeling: meeting the person, not reading a CV. Voice first, then proof, then one clear next step.

| Part | Recipe |
|---|---|
| Hero | Face plus a point of view. One line in display type at `clamp(3rem, 8vw, 8.5rem)` that sounds like them, beside a portrait or a 3 to 5s muted loop of them on camera framed 4:5 or 9:16, because their audience knows them from vertical video. Next to it a live "latest drop" card (newest video, episode, issue or book) pulled from the YouTube Data API, RSS or the newsletter platform at build time with ISR (`revalidate: 3600`). One primary action: an inline email field for the newsletter, not a link to another page |
| Scroll | Lenis `lerp: 0.1` on desktop, native on touch. Keep the page short: six or seven sections. Visitors arrive from a bio link with 10 seconds of attention |
| Now feed | Latest content as a grid of 9:16 and 16:9 cards. Hover (desktop) or long-press (touch) plays a muted preview after a 250ms intent delay so casual pointer passes do not trigger video. Cards enter with Motion `whileInView` opacity 0 to 1 and `y: 20` to 0, `transition: { duration: 0.5, ease: [0.22,1,0.36,1] }`, 0.05s stagger |
| Reveals | Key phrases get a highlighter sweep (`background-size: 0% 40%` to `100% 40%` over 0.6s) in the brand colour. Name or POV line can play a variable font weight shift on hover (`wght` 400 to 800 over 0.4s). Use a scrubbed reveal for at most one manifesto paragraph |
| Proof | Live numbers (subscribers, readers, students) from the platform APIs in tabular numerals, rounded honestly ("212k", not "200k+"). "Featured in" logos in one ink colour. Testimonials as short quotes with face, name and what changed for them |
| Type | One expressive display face with a plain body. Free options: Bricolage Grotesque, Instrument Serif, Unbounded or Clash Grotesk-style alternatives such as Familjen Grotesk, paired with Geist or Figtree. Handwriting only if it is the person's own scanned hand |
| Colour | Lift the palette from their own world: the set, the thumbnails, the book cover. One signature colour used big at least once (a full-bleed section or the newsletter block) with neutrals everywhere else. A bright lime such as `#D4FF3F` on ink works for a loud creator; a muted terracotta on cream suits a coach |
| Hover and cursor | A small cursor label ("Watch", "Read", "Listen") over content cards only: a 64px circle following with `gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" })`. Product cards tilt up to 6 degrees with a spring. Buttons press to 0.97 |
| Timing | Snappy: 0.4 to 0.7s for entrances, 0.15 to 0.25s for UI. Personality shows in small details, not long sequences |
| Sections | Hero (face, POV line, latest drop, subscribe); now feed; start here (three best pieces for new visitors); about in their own voice with a photo timeline; products, courses or books; work with me (speaking, brand partnerships, media kit); testimonials; newsletter again with a preview of the last issue; footer with socials |
| Signature ideas | 1. Start here router: two quick questions ("What brings you here?" and "How much time do you have?") route a new visitor to the three pieces that suit them, with Motion `AnimatePresence` between steps. 2. Live media kit: a page for brand partners with audience stats refreshed daily from the APIs, recent partnership results and a PDF generated server-side on request. 3. Issue preview: the newsletter signup shows the real last issue inside a phone frame that scrolls on hover, so people see exactly what they are signing up for |
| Avoid in this category | Link-in-bio clones stretched to desktop; "Hi, I'm ... and I help people ..." headlines; follower counts as the main message; word-by-word scrubbed text across the whole page; magnetic buttons on everything; logo marquees; cursor blob trails; neon gradient dark mode; AI-generated headshots |
| Tracking | `newsletter_signup` (with location: hero, footer or issue_preview), `latest_drop_click`, `start_here_complete`, `video_preview_play`, `product_click`, `media_kit_view`, `media_kit_download`, `partnership_enquiry`, `speaking_enquiry`, `social_outbound` (platform) |
| Reduced motion and performance | Under reduced motion previews never autoplay (a play button appears), highlighter sweeps show filled and the cursor label is removed. Preview videos are 480p, 3 to 4s, under 400 KB each, `preload="none"` until hover intent. API data is fetched server-side and cached so the page never waits on a platform API |

**What the best creator sites do now:** they serve the visitor's next step first. Strong examples put the latest book or video at the top of the hierarchy, give each role its own page, scatter testimonials through a long-form home page and repeat the subscribe action with a clear time promise ("5 minutes a week"). Newsletter-led creators preview real issues in phone mockups and show subscriber counts and sponsor metrics openly.

Sources: [research/notes/recipes_batch3.md](../research/notes/recipes_batch3.md)

### Gaming, entertainment, music, nightlife

The feeling: the doors open and the bass hits. Loud, physical and playable.

| Part | Recipe |
|---|---|
| Hero | Full screen `100svh`. Either a real-time R3F scene or a graded video loop, opened by a short title sequence (logo or title assembling over 1.2 to 1.6s, never longer). Display type at 16vw to 24vw. For a club or festival the line-up is the hero: tonight's acts as huge type with set times and the ticket button beside them. For a game: key art plus trailer, wishlist and platform buttons. For an artist: the new release with a play button that starts audio on first click |
| Scroll | Lenis `lerp: 0.08 to 0.1`. Scroll velocity drives a skew on type and media rows: read `lenis.velocity`, map to `skewY` clamped to plus or minus 6 degrees, apply with `gsap.quickTo(el, "skewY", { duration: 0.3, ease: "power3" })` |
| Depth | R3F with `@react-three/postprocessing`: Bloom intensity 0.6 to 1.2 with `luminanceThreshold: 0.6`, ChromaticAberration offset 0.001 to 0.002 tied to scroll velocity. Clamp `dpr={[1, 1.75]}`. For music, audio reactivity through a Web Audio `AnalyserNode` with `fftSize: 256` driving uniforms, only after the visitor turns sound on |
| Transitions | Branded page transitions: a full-screen wipe in the brand colour carrying the logo, 0.5 to 0.7s, `expo.inOut`, done with the View Transitions API in the App Router or a GSAP overlay timeline. Shared elements (cover art, character, event poster) morph between list and detail with Motion `layoutId` |
| Reveals | Type that behaves like the venue: flicker like worn signage using `steps(6)` opacity keyframes over 0.4s; ScrambleText on act names and game titles over 0.8s; posters that drop in with a Motion spring (`stiffness: 260, damping: 18`) for a slight overshoot |
| Play | Small playable moments on every page: click-and-hold illustrations that change state, stickers you can drag and leave on the page (Motion `drag` with `dragElastic: 0.2`), ticket cards that flip and tear, a low frame-rate drag carousel for a retro or arcade feel |
| Type | Compressed or wide display faces with a mono for data. Free: Big Shoulders Display, Six Caps, Archivo (animate the `wdth` axis from 62 to 125 with scroll velocity), Darker Grotesque; JetBrains Mono or IBM Plex Mono for set times, prices and stats. Line-up lists set uppercase with `letter-spacing: -0.02em` |
| Colour | Night base `#0A0A0B` with white `#FFFFFF`, plus one or two hot accents taken from the act, game art or venue lighting (UV violet, acid green, sodium orange `#FF6A13`). Allow full-bleed colour flips per event or chapter. Black and white with one effect layer is the strongest current look for game and film worlds |
| Hover and cursor | A custom cursor is right here: a 12px dot that grows to 72px with a label ("Play", "Tickets", "Drag") over interactive items. Magnetic pull only on the primary CTA (strength 0.3, return over 0.5s `elastic.out(1, 0.4)`). Optional UI sounds, muted by default, with a visible sound toggle in the header |
| Timing | Fast and punchy: 0.3 to 0.6s with `expo.out` or `power4.out`, broken by a few long held moments (the title sequence, a pinned character reveal). Contrast in pace is what makes it feel like a show |
| Sections | Hero; line-up or event list (date, time, venue, price and sold-out state, filterable by night or genre); the world (characters, tracks, story timeline, venue floors); media (trailer, gallery, persistent music player); tickets, wishlist or buy, plus merch; venue info (map, entry policy, age limit, accessibility, last entry); community (Discord, newsletter); footer with a reveal |
| Signature ideas | 1. Live timetable: the line-up as a stage by time grid you can scrub like a set clock. On event night a "now playing" line moves in real time with the current act highlighted. 2. Persistent player dock: an audio player in the root layout that survives route changes, shows now playing and feeds the audio-reactive visuals site-wide. 3. Ticket you keep: purchased tickets render as collectible cards with the buyer's name and seat or night, a tear animation on purchase and an Apple Wallet or Google Wallet pass |
| Avoid in this category | Synthwave sunset grids and neon gradients; glitch on everything; autoplay sound; preloaders longer than 2s; particle fields with no meaning; "scroll to explore" mouse icons; event grids that look like a ticketing marketplace; 3D scenes that run at full quality on phones |
| Tracking | `ticket_click` (event and tier), `ticket_purchase`, `wishlist_click` (platform), `trailer_play`, `trailer_progress_50`, `audio_play` (track), `sound_toggle`, `lineup_filter`, `timetable_scrub`, `discord_join`, `newsletter_signup` |
| Reduced motion and performance | Detect GPU tier with `detect-gpu` and pick scene quality; tier 0 or 1 and phones get DPR 1, no postprocessing and a poster image. Under reduced motion: no skew, no flicker, no scramble, transitions become 0.2s crossfades. Photosensitivity: no element flashes more than three times per second (WCAG 2.3.1), even in full-motion mode. Video `preload="metadata"`, trailers load on click |

**What the best entertainment sites do now:** they are playable worlds rather than brochures. Huxley Saga (SOTD Nov 2026) opens with a title sequence, cinematic product cards, a character slider, a story timeline and a parallax desert, all in black and white. The Rechabite venue site makes buttons tilt, headlines shimmy, letters flicker like worn signage, characters fall from the sky and the logo fall apart. Paaspop's 50-year site is a "digital playground" with a magic hat, festival areas and ticket cards. Sweet Justice adds stickers, a games shelf, velocity scroll and a branded page transition. Browser games such as Aura Underground and Paradox show how far real-time play now goes on the web.

Sources: [research/notes/recipes_batch3.md](../research/notes/recipes_batch3.md)

### Real estate, general: agencies, developers, rentals

The feeling: a clever local guide holding the keys. Bright, clear and useful first, good-looking while it helps.

| Part | Recipe |
|---|---|
| Hero | Search is the hero. A headline about the place, not about dreams, over a daylight photo or short loop of the neighbourhood (streets, parks, light), not a staged interior. A search composer as one wide pill: Buy or Rent tabs, location with autocomplete, budget, Search. Under it a live chip ("37 new homes this week in Ghent") from the listings feed. For a new-build developer the building is the hero with a floor selector beside it. Media settles from scale 1.04 to 1 over 1.2s; the search pill is interactive from first paint |
| Scroll | Lenis `lerp: 0.1` on marketing and story pages only. Listing results, maps and property pages use native scroll so lists, maps and galleries behave as people expect |
| Map search | Map-first results with MapLibre GL (free) and vector tiles: price markers, clustering and a "draw your own area" tool. Hovering a card scales its marker to 1.15 and raises it; hovering a marker highlights its card. Moving the map updates the list with a 300ms debounce and a "Search this area" button rather than silent reloads |
| Shared transitions | Card to property page with Motion `layoutId` on the lead image (`type: "spring", stiffness: 300, damping: 30`), so the photo grows into the gallery. Gallery opens full screen with swipe and pinch support and a thumbnail strip |
| Data storytelling | One scroll-told data section per site: what the same rent buys across areas, price per m2 trends or commute times. Animated floor plans in SVG that grow or shrink with the numbers, scrubbed with `scrub: 0.8`, values in tabular numerals |
| Reveals | Modest: 0.6s fade and 24px rise, 0.06s stagger, `power3.out`. Numbers count once. Nothing delays the search or the listings |
| Type | Friendly, confident grotesk with excellent numerals. Free: Hanken Grotesk, Schibsted Grotesk, Manrope or Geist. Prices at 1.5rem to 1.75rem bold, `tabular-nums`; key facts (beds, baths, m2, energy rating) as a compact icon row in 14px to 15px |
| Colour | Daylight palette: warm off-white `#FAF7F2`, ink `#1B1D1F` and one brand colour used with conviction. Current winners show two directions: cream `#F8E6C4` on black for a social housing body or cobalt `#0072E3` with amber `#FFB200` for a student rental brand. Status colours stay fixed site-wide: available green, under offer amber, sold or let grey |
| Hover and cursor | No custom cursor. Listing cards cycle through three photos based on pointer x position (no arrows), the save heart pops 1 to 1.25 to 1 over 0.35s with a spring and cards lift 4px over 0.25s |
| Timing | UI at 150 to 250ms. Story sections 0.6 to 1s. Search results must render in under 1s after submit |
| Sections | Hero search; new and featured listings; neighbourhood guides with real local photography; budget or data story tool; services (sell, let, manage) with an instant valuation; agents with direct WhatsApp and real photos; sold or let record with dates; reviews; for developers: availability table, floor and unit selector, site plan, construction progress timeline and brochure download; footer with offices and opening hours |
| Signature ideas | 1. Budget lens: enter a monthly budget and watch an animated floor plan show how many m2 it buys in each area, with live listings for each answer. 2. Commute rings: pick a workplace and travel-time isochrones (OpenRouteService or OSRM) recolour the map while listings outside the ring fade to 30% opacity. 3. Living building: for developments, an R3F or SVG stack where each unit is coloured by availability; click a unit to open its plan, price and sun path through the day (SunCalc) shaded across the floor plan |
| Avoid in this category | Slow cinematic luxury pacing on search pages; stock key-handover photos; "Find your dream home" headlines; featured-listing carousels with arrows; forced sign-up to see prices; full-screen valuation pop-ups; autoplaying 360 tours; agent grids of identical crossed-arm portraits |
| Tracking | `search_submit` (filters), `map_draw_area`, `map_search_this_area`, `listing_card_open`, `listing_save`, `gallery_open`, `floorplan_open`, `viewing_request`, `valuation_start`, `valuation_complete`, `agent_whatsapp_click`, `budget_lens_use`, `commute_set`, `unit_select` |
| Reduced motion and performance | Listing pages server-rendered with `RealEstateListing` and `Offer` schema. Images through `next/image` with accurate `sizes` and AVIF. The map loads on interaction or when its section is near, with a static image first. Long lists virtualised with TanStack Virtual. Under reduced motion `flyTo` becomes `jumpTo`, shared transitions become crossfades and floor plans show their end state |

**What the best mid-market property sites do now:** they make search and data feel crafted. InterNest Realty Partners (Nominee Nov 2026) has map search where you draw your own area, region price markers, an investor quiz with a compass, a market-in-figures section and a services compass. The Shrinking Apartment (Nominee Dec 2026) tells one data story: the same rent covers 1,378 square feet in one city and 210 in Manhattan, with furniture disappearing as you scroll. Units (SOTD Jul 2026) sells student rentals as a lifestyle with scrollytelling, a home gallery and hover details in cobalt and amber. Urbanex Living Shift (Nominee Dec 2026) uses WebGL and bold type for rental living. Woonpact (Honorable Mention Oct 2026) shows affordable housing can look confident and colourful.

Sources: [research/notes/recipes_batch3.md](../research/notes/recipes_batch3.md)

### Luxury real estate, villas, premium interiors

The feeling: a slow walk through the property. Calm, expensive, cinematic.

| Part | Recipe |
|---|---|
| Hero | Full-screen (`100dvh`) video or photo of the property at its best light. Bottom-anchored headline, one button ("Book a viewing"). Media settles from scale 1.08 to 1 over 2 to 2.5s |
| Scroll | Lenis with `lerp: 0.07 to 0.09` (slower than default) synced to ScrollTrigger |
| Depth | Two or three layers per image section: background image moves `yPercent: -8 to -15` with `scrub: 1`, the headline moves less, a small caption moves least. Desktop only |
| Image expansion | An inset image grows to full-bleed as it scrolls in: `clip-path: inset(15% 20% round 24px)` to `inset(0% 0% round 0px)`, scrubbed while the section is pinned for about one screen |
| Reveals | Masked line rise on headings (1.2 to 1.4s, `cubic-bezier(0.22,1,0.36,1)`, 0.12s stagger), fades with 30 to 40px rise on text, images unmask with clip-path |
| Type | One light serif display (weight 300 to 400, large, tight tracking) or a refined grotesk; small caps labels with +0.2em tracking for location, size and price. No bold headlines |
| Colour | Warm off-white or deep near-black, one muted accent (bronze, sand, olive). The photography carries the colour |
| Hover and cursor | Property cards: image zooms 1.05 over 0.8 to 1s, a custom cursor circle with "View" replaces the pointer over cards. Magnetic primary button at small strength. All of it off on touch |
| Timing | Everything slower than a tech site: reveals 1 to 1.4s, hovers 400 to 600ms, no bounce or spring overshoot |
| Sections | Signature properties (stacking cards or a horizontal pinned gallery), location and lifestyle, floor plans and specs, the developer or agent, enquiry form (property, budget, timeline, contact) |
| Tracking | `cta_book_viewing`, `property_card_open`, `gallery_open`, `brochure_download`, form step events |

Keep: `prefers-reduced-motion` turns off parallax, pinning and Lenis smoothing; images stay sharp (AVIF, correct sizes); the hero video is under 4 MB with a poster image.
