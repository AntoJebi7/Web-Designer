# Category design recipes, batch 1

Researched 18 December 2026 from the Awwwards category pages (Food and Drink, Architecture, Technology, Transport, Cars and Bikes, Finance), the recent.design feed and the live sites listed under each recipe. Fonts and colours were read from each live site's CSS. Every font named in a recipe is free (Google Fonts, Fontshare or OFL) unless it says otherwise.

Stack: Next.js, Tailwind, GSAP ScrollTrigger, Lenis, Motion and R3F. Treat the values as starting points and tune them in the browser.

---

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

**Sources (restaurant)**
- https://www.awwwards.com/websites/food-drink/ (category page, Sites of the Day filter)
- https://cafetroebel.estrela.studio/ (natural wine bar: Instrument Serif at about 337px over Inter 13px, `#F0E89F` on `#42251D`, sections "Pouring now", "Something to share", "Come by")
- https://www.blanchettesoho.co.uk/ (bistro: Cormorant Garamond, sage `#72735F` on cream `#F5F3E7`, its own mural art as the brand, square buttons, sections for private dining, What's on and Find a table)
- https://therechabite.com.au/ (multi-level venue: Founders Grotesk Condensed at about 270px, pink `#FF5598` with blue `#007AD8`, an events list leads the home page)
- https://thunder-buns.com/ (smashburger delivery: loud, order first)
- https://esther.studiofreight.dev/ (rum brand: home scroll, menu and bottle cap interaction as highlighted elements)
- https://www.kvartobrenovac.rs/, https://tacosaquibali.com/, https://www.impastofornoantico.com/ (recent cafe, taqueria and bakery entries)

---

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

**Sources (construction)**
- https://www.awwwards.com/websites/architecture/ (category page, Sites of the Day filter)
- https://structureengineering.com.au/ (structural engineers: Sequel Sans with PP Fraktion Mono, `#F5F5F5` base, red `#E80000`, an index of about 45 projects, "Do it once. Do it right.")
- https://derckx.nl/ (design-and-build contractor: black with green `#008150`, a repeated "Smart people choose..." headline series, a blunt promise list and a process entry picker)
- https://r-o.com/ (general contractor: condensed display with Open Sans, crimson `#A41D39`, a 34s hero video, values and sectors including mission critical and advanced manufacturing)
- https://citadelgroup.org/ (a network of seven firms: national map, case studies, partner directory)
- https://www.chetwoods.com/, https://lpas.com/, https://dcspaces.co.uk/, https://wood-base.nl/ (further Architecture category entries)

---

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

**Sources (logistics and automotive)**
- https://www.awwwards.com/websites/transport/ and https://www.awwwards.com/websites/cars-bikes/ (category pages, Sites of the Day filter)
- https://lodisna.com/ (international haulier: about 240px hero type, red `#F32735` on navy `#011C4D`, fleet video, GPS traceability, 24/7 traffic desk and control tower as features)
- https://www.spykercars.com/ (supercar maker: Futura PT Condensed (paid) with Swiss 721, 12px body, heritage, boutique and events)
- https://www.hispanosuizacars.com/ and https://thetestcenter.no/en/ (automotive entries: studio darkness, test-drive storytelling)
- https://coachmanluxury.com/ (coach charter: a useful counter-example of the sports-partnership and stock-photo template to avoid)
- https://recent.design/ (feed items "Route map card" and "Fabric map component")

---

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

**Sources (SaaS and AI)**
- https://www.awwwards.com/websites/technology/ (category page, Sites of the Day filter)
- https://ethiack.com/ (AI security: `#0B191B` tinted dark, `#5EFF88` links, FK Grotesk with FK Grotesk Mono (paid), 28px card radius, features as "See. Test. Act.")
- https://rasa.com/mantle (AI orchestration: one conversation followed step by step, Bureau Sans with mono (paid), warm neutrals `#C8C0B6` and `#524A43`, peach `#FFB28C`)
- https://leonardo.ai/, https://slateteams.com/, https://www.different.ai/, https://atlasmotion.com/ (further Technology category winners)
- https://recent.design/ (feed items "Inception AI thinking states", "Agentic toast notifications", "Agent reading and annotating", "Kinetic token API concept", "Shader page transition", "ElevenLabs feature cards")

---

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

**Sources (finance)**
- https://www.awwwards.com/websites/finance/ (category listing)
- https://hole.money/ (personal finance app: IBM Plex Serif at 120px with Plex Sans at 22px, `#C3C3C3` base, vermilion `#DC4523`, ink blue `#222991`, 24px cards with an inset hairline, "Drag and record" and "Dictate and record" sections, analytics with real figures)
- https://impera.finance/ (property finance lender: navy `#010518` with sky `#9DDDFF`, funding process steps, case studies, an inline booking calendar)
- https://www.moto-card.com/, https://mozaic.finance/, https://www.possiblefinance.com/ (further finance category entries)
- https://recent.design/ (feed items "Rotating money stack", "3D coin motion loop", "Plasma wallet send flow", "Crypto transfer security checks", "Payment swipe interaction", "Aave website navigation", "Stripe press shelf")
