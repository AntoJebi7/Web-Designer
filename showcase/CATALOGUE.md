# Catalogue: what this playbook can build

Every effect, section type, site direction and animation the playbook knows, with the skills that build it, the library it runs on, the prompt template that builds it (when one exists) and the doc that explains it.
Rows marked (demo) have a short recording in `media/`. Nothing here is a finished design: each one is restyled for the business it is built for.

## Prompts

Reusable briefs in [docs/prompts/](../docs/prompts/README.md), written in our own words. Fill the `{slots}` from the project's `DESIGN.md`, then hand the brief to the builder.

| Prompt | Type | What it produces | Catalogue items it covers |
|---|---|---|---|
| [ring-loader-carousel.md](../docs/prompts/ring-loader-carousel.md) | Hero opening | Cards dealt into a tilted ring while a real counter loads, then the camera moves inside the ring: a full-screen carousel | Loader becomes the hero, Ring loader into a carousel, Loader on phones |
| [deck-wheel.md](../docs/prompts/deck-wheel.md) | Hero opening | A deck dealt into a fan that lifts into a slowly turning wheel rising out of a front band | Loader becomes the hero, Deck into a turning wheel |
| [subject-giant-word.md](../docs/prompts/subject-giant-word.md) | Hero opening | A video subject passes in front of a giant word by blend mode, then the page reveals around it | Subject in front of a giant word, Giant word on phones |
| [photo-deck-marquee.md](../docs/prompts/photo-deck-marquee.md) | Gallery or deck | A tilted stack of photo cards shuffling in front of a giant marquee word that reacts to scroll speed | Photo deck over a moving word |
| [video-ribbon-grid.md](../docs/prompts/video-ribbon-grid.md) | Scroll scene | A pinned ribbon of live video cards on a 3D rail that lands in a calm grid | Video ribbon into a grid |
| [scroll-objects-docking.md](../docs/prompts/scroll-objects-docking.md) | Full-page brief | Real 3D products choreographed by scroll into a container, onto the main button and into a giant letter | Objects that dock into the page, Scattered text field |
| [studio-editorial-motion-kit.md](../docs/prompts/studio-editorial-motion-kit.md) | Motion kit | Seven pieces for photo-led sites: intro, wordmark, scroll fades, titles, sticky swap, split wordmark, buttons | Cover collapse intro, Wordmark rise with rails, Scroll word fade, Difference titles, Sticky image swap, Split wordmark, Roll buttons and magnetic hover |
| [paper-explainer.md](../docs/prompts/paper-explainer.md) | Scroll scene and section system | A long page that plays like a paper explainer video: torn chapter cards, highlighter swipes, a marker circle that draws itself and a scroll camera | Paper explainer chapters, Torn chapter card, Highlighter swipe, Self-drawing marker circle, Scroll camera push and pan, Texture on twos |
| [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | Full-page brief | A site that plays like a film reel: a curtain opens through a shaped window, six sections with six different scroll behaviours, every entrance rewinds on the way up | Shaped-window curtain opening, Hero camera dive, Word spread, Zoom-through hand-off, Curtain lens, Page closes into a card, Velocity corner mark |
No prompt template exists yet for forms, layout, type and colour or phone versions: those are built from the docs linked in each row.

## Professional websites

Openings where the company's own work is the show. Plans for 12 kinds of business are in [professional-sites.md](../docs/professional-sites.md).

| Name | What it does | Skills | Library | Doc |
|---|---|---|---|---|
| Contract markup ([demo](professional/law.html)) | A clause is highlighted, struck out and rewritten while notes slide in | `professional-site`, `gsap-timeline` | GSAP | [professional-sites](../docs/professional-sites.md) |
| Receipts into a ledger ([demo](professional/accounting.html)) | Loose rows turn, sort into a table and add up to a total | `professional-site`, `gsap-timeline` | GSAP | [professional-sites](../docs/professional-sites.md) |
| Headline that answers the booking ([demo](professional/clinic.html)) | The headline changes to the time the visitor picks and the card fills with the confirmation | `professional-site`, `gsap-timeline` | GSAP, CSS clip-path | [professional-sites](../docs/professional-sites.md) |
| Knot pulled straight ([demo](professional/advisory.html)) | One line starts as a tangle and is pulled into a straight rule | `professional-site`, `gsap-timeline` | SVG, GSAP | [professional-sites](../docs/professional-sites.md) |
| Exploded product ([demo](professional/manufacturing.html)) | A valve opens into its parts with labels that follow them in 3D | `professional-site`, `threejs-fundamentals` | three.js, GSAP | [professional-sites](../docs/professional-sites.md) |
| Plan becomes the building ([demo](professional/architecture.html)) | A floor plan is drawn, the camera drops and walls and roof rise from the same lines | `professional-site`, `threejs-fundamentals` | three.js, GSAP | [professional-sites](../docs/professional-sites.md) |
| Tracking that moves the scene ([demo](professional/logistics.html)) | Searching a number makes the crane lift that container onto a truck | `professional-site`, `threejs-fundamentals` | three.js, GSAP | [professional-sites](../docs/professional-sites.md) |
| Building as the menu ([demo](professional/residences.html)) | Lit windows are homes for sale. Tap one for its plan, price and sun | `professional-site`, `threejs-fundamentals` | three.js raycasting, GSAP | [professional-sites](../docs/professional-sites.md) |
| Cover you can see ([demo](professional/insurance.html)) | Each switch colours a part of the house and changes the price | `professional-site`, `threejs-fundamentals` | three.js, GSAP | [professional-sites](../docs/professional-sites.md) |
| One task, start to end ([demo](professional/software.html)) | A gap in the rota is found and filled with one drag | `professional-site`, `gsap-timeline` | GSAP | [professional-sites](../docs/professional-sites.md) |

## Openings

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Loader becomes the hero ([demo](media/opening.gif)) | A real progress counter deals the business's cards into a ring or fan that opens into the hero with no cut | cast, choreograph, gsap-timeline, frontend-design | CSS 3D, GSAP ticker | [ring-loader-carousel](../docs/prompts/ring-loader-carousel.md), [deck-wheel](../docs/prompts/deck-wheel.md) | [techniques](../docs/techniques.md#loader-becomes-the-hero) |
| Ring loader into a carousel ([demo](effects/ring-carousel.html)) | Cards dealt into a small tilted ring grow until the visitor stands inside a full-screen carousel | cast, choreograph, gestures | Motion, CSS 3D | [ring-loader-carousel](../docs/prompts/ring-loader-carousel.md) | [prompts readme](../docs/prompts/README.md) |
| Deck into a turning wheel | A deck flies up face down, flips into a fan then lifts into a slow wheel rising out of a front band | cast, choreograph, gsap-timeline | Motion, CSS 3D | [deck-wheel](../docs/prompts/deck-wheel.md) | [prompts readme](../docs/prompts/README.md) |
| Subject in front of a giant word ([demo](effects/giant-word.html)) | A video subject passes in front of a huge word using a blend mode, no masks or cut-outs | cast, charles-hero-effects, frontend-design | CSS blend modes, video | [subject-giant-word](../docs/prompts/subject-giant-word.md) | [techniques](../docs/techniques.md#subject-in-front-of-a-giant-word) |
| Photo deck over a moving word | Tilted photo cards shuffle in front of a giant marquee line that reacts to scroll speed | gsap-timeline, gsap-scrolltrigger, gestures | GSAP, ScrollTrigger | [photo-deck-marquee](../docs/prompts/photo-deck-marquee.md) | [prompts readme](../docs/prompts/README.md) |
| Cover collapse intro | A stack of full-bleed photos wipes in then each shrinks to one framed card | gsap-timeline, choreograph | GSAP | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Wordmark rise with rails | The wordmark rises into place while small service and place rails lift in one by one | gsap-timeline, gsap-plugins | GSAP + SplitText | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Hero entrance order | Nav, headline, sub line, button then a secondary strip, all text done by about 1.5s | choreograph, gsap-plugins | GSAP + SplitText | none yet | [motion](../docs/motion.md#hero-entrance) |
| It watches you | The product or mascot turns toward the cursor with a soft lag; device tilt or idle loop on phones | cast, animate | GSAP, three.js/R3F | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| It tilts with scroll | The hero object leans a few degrees as the page moves then settles | cast, gsap-scrolltrigger | GSAP, ScrollTrigger | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| Pick it up | The visitor drags and throws the object and it springs back, with a keyboard button for the same | gestures, apple-design | Motion, GSAP Draggable | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| It lands on the headline | The object drops in and rests on a headline word that dips under its weight | cast, choreograph | GSAP | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| A parade | The business's items cross the hero in a slow line and slow down under the cursor | cast, animate | GSAP | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| A liquid reveal | A grey or outline product turns full colour under a liquid edge that follows cursor or scroll | cast, threejs-shaders | WebGL shader, GSAP | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| Product wheel | Products sit on the rim of a giant hidden circle and swing in one step at a time | animate, gestures | CSS transforms | none yet | [techniques](../docs/techniques.md#product-wheel) |
| Orbital preloader | Dots on a wavy orbit that dissolve on first load only | animate | requestAnimationFrame | none yet | [techniques](../docs/techniques.md#also-in-the-repo) |
| Word mask reveals footage | The headline letters act as a window onto video that then opens to full screen | cast, gsap-timeline | GSAP, CSS mask | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Cards deal into a rail | The opening deals the business's cards into a horizontal rail | cast, choreograph | GSAP | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Split screen slides apart | Two halves of the first screen part to reveal the hero | gsap-timeline | GSAP | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Ink or liquid wipe | A fluid edge wipes the loader away into the hero | cast, threejs-shaders | GSAP, SVG or shader | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Zoom out from a detail | The page opens on a close detail and pulls back to the full picture | gsap-timeline | GSAP | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Type set like a press | The headline is set letter by letter as if on a printing press | gsap-plugins | GSAP + SplitText | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Tiles flip to one image | A grid of tiles flips over to form a single image | gsap-timeline | GSAP, CSS 3D | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Type-led hero with a cut-out | The venue name fills the screen and one dish or glass breaks through the letters | frontend-design, charles-hero-effects | CSS mask, layered PNG | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Macro loop with a status chip | A short muted loop (steam, a pour) with a live "open now" chip from real hours | frontend-design, animate | Video, CSS | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Flavour slider | Each flavour floods the screen in one colour with a huge word behind the bottle | gestures, animate | CSS, Motion | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Tracking-first hero | The tracking field is the hero and a demo number plays a shipment across the map | frontend-design, gsap-timeline | GSAP, SVG | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Terminal hero | A terminal replays real recorded CLI output with its real timings | animate | JSON frames, CSS | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Teach in the hero | A 60-second hands-on micro lesson built on the course's own method | gestures, animate | Motion | none yet | [education recipe](../docs/category-recipes.md#education-courses-coaching) |
| Letter split window | A hairline between two letters opens into a pill-shaped window onto video | motionsites-web-builder, gsap-timeline | GSAP, CSS | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| Fog day-to-night swap | The building sinks into fog, the light changes, then it rises again in the new light | motionsites-web-builder, charles-hero-effects | WebGL2 | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Depth lineup carousel | Items stand in a line that recedes into haze; drag walks the line forward | motionsites-web-builder, gestures | CSS 3D | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Shaped-window curtain opening | A full curtain colour opens through an arch or doorway built from layered CSS masks, widens and dives off the top while the hero scales into place on the same frames | animate, gsap-timeline, frontend-design | GSAP, CustomEase, CSS masks | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Pen-drawn wordmark dive | The logo draws itself as a live stroke, fills from the bottom, cards deal into a fan, then the camera dives through a letter into the hero while the cards land in their rail | cast, gsap-timeline, gsap-performance | GSAP, SVG | film-reel-sections | [motion.md](../docs/motion.md) |

## Scroll scenes

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Pinned slat (blinds) wipe between words ([demo](media/pinned-slats.gif)) | A pinned section where slats turn like blinds to swap one word or scene for the next | gsap-scrolltrigger, choreograph | GSAP, ScrollTrigger | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Pinned walkthrough | A pinned section whose scrubbed timeline switches feature panels | gsap-scrolltrigger, gsap-timeline | GSAP, ScrollTrigger | none yet | [motion](../docs/motion.md#patterns-that-work) |
| Horizontal gallery | Vertical scroll moves a pinned track sideways, with reveals inside it | gsap-scrolltrigger | GSAP, ScrollTrigger containerAnimation | none yet | [motion](../docs/motion.md#corrected-gsap-recipes) |
| Horizontal timeline | Sideways travel with dates and ticker lines on parallax layers plus jump buttons | gsap-scrolltrigger | GSAP or CSS scroll timeline | none yet | [techniques](../docs/techniques.md#3-horizontal-timeline-from-vertical-scroll) |
| Ring that becomes a drum | Cards in a flat ring fold into a vertical 3D drum the visitor spins through | gestures, gsap-utils | CSS 3D, requestAnimationFrame | none yet | [techniques](../docs/techniques.md#1-ring-that-becomes-a-drum-works-index) |
| Scroll-expanding media | A small framed image or video grows to fill the screen while the text leaves | gsap-scrolltrigger | ScrollTrigger or CSS view timeline | none yet | [techniques](../docs/techniques.md#2-scroll-expanding-media-hero-to-full-screen) |
| Video ribbon into a grid | A ribbon of live video cards travels a 3D rail, then each card flies to a calm grid | threejs-react-three-fiber, threejs-shaders, gsap-scrolltrigger | three.js, ScrollTrigger | [video-ribbon-grid](../docs/prompts/video-ribbon-grid.md) | [prompts readme](../docs/prompts/README.md) |
| Objects that dock into the page ([demo](effects/travelling-object.html)) | Product objects on one WebGL layer fly into a container that docks on the main button | threejs-fundamentals, threejs-materials, cad | three.js, Lenis | [scroll-objects-docking](../docs/prompts/scroll-objects-docking.md) | [prompts readme](../docs/prompts/README.md) |
| Sticky image swap | A sticky list of services swaps the photo beside it as each name becomes active | gsap-scrolltrigger | GSAP, ScrollTrigger | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Scroll-scrubbed aerial climb | A sticky aerial video climbs with scroll while big type rises over it | motionsites-web-builder, gsap-scrolltrigger | ScrollTrigger, video | none yet | [trades recipe](../docs/category-recipes.md#trades-and-home-services-plumbers-electricians-builders-landscapers) |
| Fly-in to a floating scene | Scroll flies the camera in toward a floating scene built from video and cut-outs | motionsites-web-builder, gsap-scrolltrigger | ScrollTrigger, video | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| Laptop dive | Scroll dives into a laptop screen to reveal the work, with Lenis paused | motionsites-web-builder, gsap-scrolltrigger | GSAP, Lenis | none yet | [motion](../docs/motion.md#one-smoother-one-loop-one-engine) |
| Plate reveal | A dish photo grows from a small circle to full while the section is pinned | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Glass silhouette reveal | A bar photo opens through a glass-shaped SVG clip that scales up | gsap-scrolltrigger | ScrollTrigger, SVG clipPath | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Ingredient depth parallax | Cut-out herbs, crumbs or ice drift on two or three layers around a fixed plate | gsap-scrolltrigger, charles-hero-effects | ScrollTrigger | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Proof and pour meters | A dough blob rises or a glass fills with scroll beside the real recipe timeline | gsap-scrolltrigger | ScrollTrigger, SVG | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Blueprint to photo | A technical drawing is wiped away to show the finished photo beneath | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Exploded view | A product or assembly separates into its parts as you scroll | cad, threejs-animation, gsap-scrolltrigger | three.js/R3F, ScrollTrigger | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Container doors | Two halves of a container front open while the photo behind scales | gsap-scrolltrigger | ScrollTrigger | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Distance meter | Scroll progress maps to the real length of the network with a corner readout | gsap-scrolltrigger | ScrollTrigger | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Month in motion | One sample customer's month where transactions fly into categories in the real app UI | gsap-scrolltrigger, gsap-plugins | ScrollTrigger, Flip | none yet | [finance recipe](../docs/category-recipes.md#finance-fintech-crypto-insurance) |
| Inside the treatment | Scroll from the outside down into the tooth, joint or vertebra, explained in plain words | gsap-scrolltrigger | ScrollTrigger | none yet | [health recipe](../docs/category-recipes.md#health-clinic-dental-wellness-fitness) |
| Movement line | One SVG line traces the range of motion being restored, with real degrees | gsap-scrolltrigger, gsap-plugins | ScrollTrigger, DrawSVG | none yet | [physio recipe](../docs/category-recipes.md#physiotherapy-chiropractic-allied-health) |
| Learning path map | The syllabus drawn as a route that draws on scroll, one stop per module | gsap-scrolltrigger, gsap-plugins | ScrollTrigger, DrawSVG | none yet | [education recipe](../docs/category-recipes.md#education-courses-coaching) |
| Day at the property | A pinned section where the light moves from dawn to night and the copy changes by hour | gsap-scrolltrigger | ScrollTrigger, scrubbed video | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| Planning timeline | Twelve months to the day scrubbed on scroll, with what the planner handles at each step | gsap-scrolltrigger | ScrollTrigger | none yet | [weddings recipe](../docs/category-recipes.md#weddings-event-planners-and-venues) |
| Sticky stacking job story | Sticky cards stack to walk through one real job from call to finish | gsap-scrolltrigger | ScrollTrigger or CSS sticky | none yet | [trades recipe](../docs/category-recipes.md#trades-and-home-services-plumbers-electricians-builders-landscapers) |
| One becomes many | A single highlighted dot multiplies into the real number of people helped | gsap-scrolltrigger, threejs-react-three-fiber | canvas 2D or R3F instancedMesh | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |
| Inset image to full bleed | An inset rounded image grows to full bleed while pinned for about one screen | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Slow walk through the property | A pinned fly-in or splat walk-through of the home | gsap-scrolltrigger, threejs-react-three-fiber | ScrollTrigger, splat viewer | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Section cut | A draggable plane slices through the building to show structure and finishes | threejs-react-three-fiber, gestures | R3F clipping planes or clip-path | none yet | [architecture recipe](../docs/category-recipes.md#architecture-and-interior-design-studios) |
| Plan to photo | The floor plan is wiped away to reveal the finished room, scrubbed while pinned | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [architecture recipe](../docs/category-recipes.md#architecture-and-interior-design-studios) |
| Light study | One room from morning to night on scroll | charles-hero-effects, gsap-scrolltrigger | ScrollTrigger, scrubbed video | none yet | [architecture recipe](../docs/category-recipes.md#architecture-and-interior-design-studios) |
| Photo and pinned chapters | Non-WebGL story moments: photo chapters, pinned chapters, a picture that develops | design-taste-frontend, gsap-scrolltrigger | ScrollTrigger | none yet | [skills map](../docs/skills-map.md#direction-and-brand) |
| Scroll-scrubbed video | Video playback follows scroll position | gsap-scrolltrigger | ScrollTrigger, video | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Paper explainer chapters | Each chapter is a tall section with a sticky stage; one eased clock writes its progress and every piece reads its own time window | animate, choreograph, frontend-design | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Torn chapter card | A full-bleed card in the chapter colour slides up and away with a torn strip hanging off its edge | animate, frontend-design | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Highlighter swipe | A masked highlighter stroke swipes left to right behind a key phrase, text stays crisp | animate, better-typography | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Self-drawing marker circle | A hand-drawn circle draws itself around a key number with a growing conic mask | animate | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Scroll camera push and pan | A camera wrapper pushes in on each highlighted line and pans across a three-step timeline; softer on phones | animate, animation-performance | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Texture on twos | Only the paper grain and ink wobble update at 12 frames a second, like hand animation | animate, animation-performance | Plain CSS variables, one requestAnimationFrame loop | [paper-explainer.md](../docs/prompts/paper-explainer.md) | [paper explainer prompt](../docs/prompts/paper-explainer.md) |
| Hero camera dive | Content lifts faster than the photo, then the photo scales up from a low origin like a camera flying in | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Word spread | A short line pulls its words apart as the section passes; nothing else moves | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Zoom-through hand-off | The grid scales up while the layer above fades, revealing the next section through it | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Curtain lens | Two halves open with polygon clip-paths, the frame scales and the next section rises to meet it | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Page closes into a card | The whole page clips inward into a card while the footer scales up behind it | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Velocity corner mark | A round mark that always spins, faster or reversed with scroll speed, plus a progress counter and draggable rail | gsap-scrolltrigger, animate | GSAP ScrollTrigger, CSS sticky | [film-reel-sections.md](../docs/prompts/film-reel-sections.md) | [film reel prompt](../docs/prompts/film-reel-sections.md) |
| Paper explainer chapters | Torn band tears away, highlighter swipes, a marker circle draws round the key number, a sticky note lands; the sheet ends straight and readable | animate, gsap-scrolltrigger | GSAP, CSS sticky | paper-explainer | [motion.md](../docs/motion.md) |
| Sideways film strip with word spread | Photos run sideways as you scroll; title words spread apart mid-scroll and rest as one line; the last card ends fully in view; phones get a swipe rail | gsap-scrolltrigger, gsap-performance | GSAP containerAnimation | film-reel-sections | [motion.md](../docs/motion.md) |
| Closing triptych | A full-screen clip sequence ends by returning as three numbered photo panels under the line and the button | gsap-timeline | GSAP | none | [motion.md](../docs/motion.md) |

## Section entrances

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Split-flap / dial (odometer) counter ([demo](media/counter.gif)) | Real, sourced numbers flip or roll into place once, in tabular figures | charles-ux-animation, gsap-scrolltrigger | GSAP, CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them), [motion](../docs/motion.md#patterns-that-work) |
| Headline reveal | Headline lines rise out of a mask after fonts load | gsap-plugins | GSAP + SplitText | none yet | [motion](../docs/motion.md#corrected-gsap-recipes) |
| Group reveal | A group rises 24 to 40px with children staggered, once, only where it means something | gsap-scrolltrigger, choreograph | GSAP, ScrollTrigger | none yet | [motion](../docs/motion.md#where-scroll-reveals-go) |
| Image unmask | An image opens with an inset clip-path as it scrolls in | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [motion](../docs/motion.md#patterns-that-work) |
| Marquee | A linear transform loop that pauses on hover and focus | animate | CSS | none yet | [motion](../docs/motion.md#patterns-that-work) |
| Rise and fade | The plain entrance: content lifts a little and fades in | animate | CSS or GSAP | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Clip-path wipe | Content wipes in from one of four directions | gsap-scrolltrigger | ScrollTrigger, clip-path | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Frame to full bleed | A framed image scales up to fill the section | gsap-scrolltrigger | ScrollTrigger | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Stacked cards peel | Cards in a stack peel away one by one to show the next | gsap-scrolltrigger | ScrollTrigger | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Line draws itself | A rule, route or diagram line draws in | gsap-plugins | DrawSVG | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Blur to sharp | Content comes into focus with a faded pre-blurred copy, never an animated blur filter | animate | CSS, GSAP | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Nothing moves | The content itself is the moment and the section simply appears | remove-animations | None | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Scroll word fade | Section title words go from faint to full as you scroll | gsap-plugins, gsap-scrolltrigger | GSAP + SplitText, ScrollTrigger | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Split wordmark | The wordmark assembles from clipped halves sliding together | gsap-timeline | GSAP | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Character rise | Casual sites: characters rise with a light overshoot and a short stagger | gsap-plugins | GSAP + SplitText | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Masked line rise | Calm sites: masked lines rise slowly on the entrance curve | gsap-plugins | GSAP + SplitText | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Menu rows fade up | Menu rows fade up 16px with a small stagger, once | gsap-scrolltrigger | GSAP | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Hairline rules draw in | 1px rules draw from the left as a section enters | gsap-plugins | CSS or DrawSVG | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Departure board | A split-flap board of the company's real lanes flips in as it enters view | charles-ux-animation | GSAP, CSS 3D | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Route lines drawing | Routes draw across a map as the section enters | gsap-plugins | DrawSVG | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Product diagrams drawing | Product diagrams draw themselves line by line | gsap-plugins | DrawSVG | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Fee receipt | Every price prints downward as an itemised receipt with a perforated edge | gsap-scrolltrigger | clip-path, SVG | none yet | [finance recipe](../docs/category-recipes.md#finance-fintech-crypto-insurance) |
| Charts drawing once | Charts draw their lines a single time on entry | gsap-plugins | DrawSVG | none yet | [finance recipe](../docs/category-recipes.md#finance-fintech-crypto-insurance) |
| Highlighter sweeps | A highlighter mark sweeps under key words | animate | CSS | none yet | [creator recipe](../docs/category-recipes.md#personal-brand-creator-influencer) |
| Caption reveals | Photo captions reveal after the image settles | gsap-scrolltrigger | GSAP | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |
| Impact receipt | After a gift, an animated receipt shows what that amount does | animate | Motion, next/og | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |

## Micro-interactions

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Roll buttons and magnetic hover ([demo](media/micro.gif)) | Button labels roll up to a copy of themselves; one or two buttons lean toward the cursor | animate, charles-ux-animation | CSS, GSAP quickTo | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [motion](../docs/motion.md#patterns-that-work) |
| Press feedback | Buttons dip to 0.97 scale for 100 to 160ms | animate | CSS | none yet | [motion](../docs/motion.md#durations-staggers-and-brand-feel) |
| Tooltip, popover and menu | Small surfaces open in 125 to 250ms on the UI curve | animate, shadcn | CSS, Motion | none yet | [motion](../docs/motion.md#durations-staggers-and-brand-feel) |
| Sheets and drawers | Modals, drawers and bottom sheets slide on the sheet curve | gestures, apple-design | Motion | none yet | [motion](../docs/motion.md#easing-tokens) |
| Page transition | Pages change under 0.5s | animate | View Transitions or Motion AnimatePresence | none yet | [motion](../docs/motion.md#patterns-that-work) |
| Card-to-page morph ([demo](effects/open-card.html)) | A listing card grows into its own page | animate | Motion layoutId or View Transitions | none yet | [real estate recipe](../docs/category-recipes.md#real-estate-general-agencies-developers-rentals) |
| Menu row photo follower | A dish photo follows the cursor over menu rows and tilts with its speed | animate | GSAP quickTo | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Cursor label over media | A small cursor circle with a word such as "View" over cards | animate | GSAP | none yet | [agency recipe](../docs/category-recipes.md#agency-studio-freelancer-portfolio) |
| Crosshair over drawings | A crosshair cursor with a live coordinate readout in mono | animate | GSAP | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Difference titles | Large list titles invert over photos; a second photo and a label appear on hover | animate | CSS blend modes | [studio-editorial-motion-kit](../docs/prompts/studio-editorial-motion-kit.md) | [prompts readme](../docs/prompts/README.md) |
| Hover image swap | Product images swap to a second view on hover | animate | CSS | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Card image zoom | Card images ease to 1.05 scale on hover over almost a second | animate | CSS | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Tilt on hover | Cards tilt gently under the pointer | animate | CSS, GSAP | none yet | [directions](../docs/design-directions.md#5-warm-craft) |
| Velocity skew | Content skews with scroll speed and settles | gsap-scrolltrigger | ScrollTrigger | none yet | [gaming recipe](../docs/category-recipes.md#gaming-entertainment-music-nightlife) |
| Velocity blur | Moving rows blur a little with scroll speed | gsap-scrolltrigger | ScrollTrigger | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Branded page wipes | A brand-coloured panel wipes across between pages | animate | Motion, GSAP | none yet | [gaming recipe](../docs/category-recipes.md#gaming-entertainment-music-nightlife) |
| Density toggle | A product grid switches between 2, 4 or 8 per row and re-flows | gsap-plugins | GSAP Flip | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Feature switches | Feature tabs re-flow their content in place | gsap-plugins | GSAP Flip | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Shoppable hotspots | Dots on a photo open the product they mark | animate | CSS, Motion | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Before and after slider | A drag handle compares two photos | gestures | Pointer events, clip-path | none yet | [health recipe](../docs/category-recipes.md#health-clinic-dental-wellness-fitness) |
| Install command copy | One click copies the install line with clear feedback | animate | CSS | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Press-and-hold audio | Holding a button plays a short field recording | animate | Web Audio | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |
| Live status chip | A chip built from real opening hours says "open now" or when it opens | design-taste-frontend | Intl, CSS | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Living header | The top line changes by itself with the business's hours in its own time zone | design-taste-frontend | Intl | none yet | [local services recipe](../docs/category-recipes.md#local-services-salon-repair-cleaning-legal-accounting) |
| Service clock | Photos and menu follow the kitchen's real day: breakfast, lunch then bar | frontend-design | CMS, CSS | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Today's chalkboard | Staff type the specials into one field and they render as chalk lettering | frontend-design | SVG filters, variable font | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Next-slot and capacity chips | Next free slots per practitioner and a fill bar on each class from real bookings | charles-ux-animation | CSS | none yet | [health recipe](../docs/category-recipes.md#health-clinic-dental-wellness-fitness) |
| Ship pulse | A strip of real changelog dates in the hero, each cell linking to its entry | frontend-design | CSS grid | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Trace everything | Every AI answer on the site can expand to show its sources and steps | shadcn | Motion | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Live studio signals | Local time, what the studio is building and open slots, from a CMS | frontend-design | Intl, CMS | none yet | [agency recipe](../docs/category-recipes.md#agency-studio-freelancer-portfolio) |
| Claims clock | A running clock of the real median time from claim to payout | charles-ux-animation | CSS | none yet | [finance recipe](../docs/category-recipes.md#finance-fintech-crypto-insurance) |
| Proof-of-reserves panel | Reads the latest block height and reserve ratio on load | frontend-design | Fetch, CSS | none yet | [finance recipe](../docs/category-recipes.md#finance-fintech-crypto-insurance) |
| Archive as an object | Past collections as book spines or a garment rail the visitor drags through | gestures | GSAP Draggable | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Live timetable | A stage by time grid you scrub like a set clock, with a real-time "now playing" line | gestures | CSS grid | none yet | [gaming recipe](../docs/category-recipes.md#gaming-entertainment-music-nightlife) |
| Persistent player dock | An audio player that survives page changes and drives audio-reactive visuals | animate | Web Audio, Motion | none yet | [gaming recipe](../docs/category-recipes.md#gaming-entertainment-music-nightlife) |
| Field log | Dated updates from teams on the ground as a living feed | frontend-design | CMS | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |
| Find your dot | A returning donor finds the dot their gift funded | gestures | canvas 2D | none yet | [non-profit recipe](../docs/category-recipes.md#non-profit-community-ngo) |
| Issue preview | The newsletter signup shows the last real issue in a phone frame that scrolls on hover | animate | CSS | none yet | [creator recipe](../docs/category-recipes.md#personal-brand-creator-influencer) |
| Live media kit | A partner page with audience stats refreshed daily and a PDF on request | frontend-design | Server route | none yet | [creator recipe](../docs/category-recipes.md#personal-brand-creator-influencer) |
| Home exercise cards | The clinic's own short captioned exercise clips patients can save | animate | Video | none yet | [physio recipe](../docs/category-recipes.md#physiotherapy-chiropractic-allied-health) |
| Material library | Photographed samples that open the projects that use them | animate | CSS | none yet | [architecture recipe](../docs/category-recipes.md#architecture-and-interior-design-studios) |
| Scene switcher | Buttons switch the hero between the property's scenes | animate | Motion | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| Cursor-led reveal | The cursor uncovers a hidden image or layer | animate | GSAP, CSS mask | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Drag to explore | The visitor drags a canvas or rail to look around | gestures | GSAP Draggable, Motion | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Hover sound | Sound on hover, off by default | animate | Web Audio | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Attribute effects | Small parallax, magnetic, split text, spotlight and cursor effects set by HTML attributes | animate | StringTune | none yet | [techniques](../docs/techniques.md#also-in-the-repo) |
| Toasts | Success and error messages after a form or async button | ask-sonner, charles-ux-animation | Sonner | none yet | [skills map](../docs/skills-map.md#motion-and-heroes) |
| One product on every screen ([demo](effects/every-screen.html)) | The frame changes from iPhone to Android, tablet, Windows, Mac and website and the product rearranges itself | animate, better-typography | Container queries, GSAP | none yet | [product screens](../docs/product-screens.md) |
| Letters that lean in ([demo](effects/type-wave.html)) | Letters near the pointer grow wider and heavier while the rest make room | animate, better-typography | Variable font, GSAP | none yet | [craft](../docs/craft.md) |

## 3D and WebGL

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Hero object | One model or shader object that reacts to cursor and scroll | threejs-react-three-fiber, threejs-interaction | three.js/R3F | none yet | [3d](../docs/3d.md#patterns) |
| Scroll story | The camera moves through chapters as you scroll | threejs-react-three-fiber, gsap-scrolltrigger | R3F, drei ScrollControls or ScrollTrigger | none yet | [3d](../docs/3d.md#patterns) |
| Product viewer or configurator | Orbit, colour and material swaps with hotspots | threejs-interaction, threejs-materials | R3F, drei | none yet | [3d](../docs/3d.md#patterns) |
| Shader background | A full-screen gradient or noise shader behind normal content | threejs-shaders | three.js or hero-effects kit | none yet | [3d](../docs/3d.md#patterns) |
| Particles and fields ([demo](effects/bead-morph.html)) | Instanced points that form shapes or follow the cursor | threejs-geometry, threejs-performance | R3F instancing | none yet | [3d](../docs/3d.md#patterns) |
| Walkthrough | A camera path through a building or room model | threejs-animation | R3F, Theatre.js or GSAP | none yet | [3d](../docs/3d.md#patterns) |
| 3D text and logo | Lit 3D type or a modelled logo | threejs-lighting | drei Text3D | none yet | [3d](../docs/3d.md#patterns) |
| The camera walks round it | The camera orbits the product on scroll and stops on the side that matters | threejs-react-three-fiber, gsap-scrolltrigger | R3F or turntable images | none yet | [techniques](../docs/techniques.md#living-hero-patterns) |
| Product model from measurements | An original hard-surface model of the real product that can turn, open and explode | cad, render, threejs-asset-pipeline | build123d, GLB, R3F | none yet | [3d](../docs/3d.md#product-models-with-text-to-cad) |
| Low-poly toy world | A recoloured CC0 low-poly scene for playful brands | threejs-loaders, threejs-materials | R3F | none yet | [3d](../docs/3d.md#free-3d-for-playful-categories) |
| Photo hero effect ladder | Effects added one at a time over a photo hero: grain, depth parallax, background text, clouds and god rays | charles-hero-effects | WebGL hero-effects kit | none yet | [techniques](../docs/techniques.md#building-living-heroes) |
| Liquid glass tile | One glass tile bends the photo and headline under it; frost for UI cards | charles-liquid-glass | WebGL | none yet | [techniques](../docs/techniques.md#building-living-heroes) |
| Liquid lens carousel | Cards bent through a rounded lens with a slight colour split, desktop only | threejs-shaders | OGL, WebGL2 | none yet | [techniques](../docs/techniques.md#4-liquid-lens-carousel-webgl) |
| Scattered text field | Monospace characters scatter from the cursor and flash the accent colour | threejs-shaders, threejs-interaction | three.js | [scroll-objects-docking](../docs/prompts/scroll-objects-docking.md) | [prompts readme](../docs/prompts/README.md) |
| Tolerance view | A part turns with dimension callouts and live readouts | threejs-react-three-fiber | R3F | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Light-tunnel colour picker | Choosing a paint sweeps studio light in that colour across the car | threejs-lighting, threejs-materials | R3F | none yet | [logistics recipe](../docs/category-recipes.md#logistics-transport-automotive) |
| Material in the hand ([demo](effects/cloth.html)) | The hero fabric ripples under the pointer like cloth | threejs-shaders, threejs-geometry | R3F vertex displacement | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Playground toy | The studio's best experiment as a toy on the home page | threejs-react-three-fiber, threejs-shaders | R3F, Rapier | none yet | [agency recipe](../docs/category-recipes.md#agency-studio-freelancer-portfolio) |
| Living building | Units coloured by availability; click one for its plan, price and sun path | threejs-react-three-fiber | R3F or SVG, SunCalc | none yet | [real estate recipe](../docs/category-recipes.md#real-estate-general-agencies-developers-rentals) |
| Splat walk-through | A walkable photoreal capture of a show home or finished interior | threejs-react-three-fiber, threejs-performance | Splat viewer on three.js | none yet | [listings section](../docs/category-recipes.md#real-estate-listings-mls-maps-tours-and-plans) |
| Liquid picture change ([demo](effects/liquid-change.html)) | The next picture spreads from the pressed point with an edge that bends light like water | threejs-shaders, cast | three.js shader, GSAP | none yet | [techniques](../docs/techniques.md#building-living-heroes) |
| Map that unfolds ([demo](effects/map-unfold.html)) | A folded paper map opens panel by panel, then a boat draws the route and names each stop | threejs-geometry, threejs-animation | three.js, GSAP | none yet | [3d](../docs/3d.md#patterns) |

## Forms

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Step form with chips and progress ([demo](media/step-form.gif)) | One question per step, choices as chips, a progress bar and Enter to continue | charles-design-laws, charles-ux-animation, design:ux-copy | react-hook-form + zod, Motion AnimatePresence | none yet | [forms](../docs/interactive-forms.md#pattern) |
| Smart branching | Questions that do not apply are skipped | charles-design-laws | react-hook-form | none yet | [forms](../docs/interactive-forms.md#pattern) |
| Contact details last | Name and contact come after the visitor has answered the rest | charles-design-laws | react-hook-form | none yet | [forms](../docs/interactive-forms.md#pattern) |
| Success screen | Says what happens next and when | design:ux-copy | Motion | none yet | [forms](../docs/interactive-forms.md#pattern) |
| Saved progress | Answers survive a refresh | charles-ux-animation | sessionStorage | none yet | [forms](../docs/interactive-forms.md#build) |
| Spam guard | Honeypot, rate limit and a challenge only when spam appears | charles-app-audit | Server Action, Turnstile | none yet | [forms](../docs/interactive-forms.md#build) |
| Brief builder | Project type, budget and timeline reorder the work, then a pre-filled contact form arrives | charles-design-laws, gsap-plugins | Flip, react-hook-form | none yet | [agency recipe](../docs/category-recipes.md#agency-studio-freelancer-portfolio) |
| Phase picker | Visitors say where their project is and the page reorders its cases and switches the main button | charles-design-laws | Motion | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| Bring your own input | Paste a URL, snippet or file and get a real result inline with no sign-up | charles-ux-animation | Server route | none yet | [SaaS recipe](../docs/category-recipes.md#saas-ai-software-developer-tools) |
| Drop ritual | A waitlist with queue position, a server countdown and a sold-out gallery | charles-ux-animation | Server route | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Scent or goal quiz | A short quiz that ends in a suggested product or plan with a booking button | charles-design-laws | Motion AnimatePresence | none yet | [fashion recipe](../docs/category-recipes.md#fashion-retail-streetwear-beauty-products) |
| Body map | Tap where it hurts to get matching conditions, the right appointment and the next slot | charles-design-laws, gestures | SVG | none yet | [physio recipe](../docs/category-recipes.md#physiotherapy-chiropractic-allied-health) |
| Self-assessment | Returns a score page the visitor can share | charles-design-laws | react-hook-form | none yet | [education recipe](../docs/category-recipes.md#education-courses-coaching) |
| Plan your stay | Pick interests and length to get a day-by-day itinerary with bookable extras | charles-design-laws | react-hook-form | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| Date check with season light | The hero photo grades toward the chosen month and nearby open dates show | charles-ux-animation | CSS filters | none yet | [weddings recipe](../docs/category-recipes.md#weddings-event-planners-and-venues) |
| Area checker | Type a postcode and get a yes with a real arrival window, or a referral | charles-design-laws, design:ux-copy | Server route | none yet | [local services recipe](../docs/category-recipes.md#local-services-salon-repair-cleaning-legal-accounting) |
| Quote in three taps | Three trade-shaped choices give an estimate that drops into WhatsApp or the booking form | charles-design-laws | react-hook-form | none yet | [local services recipe](../docs/category-recipes.md#local-services-salon-repair-cleaning-legal-accounting) |
| Start here router | Two quick questions route a new visitor to the three pieces that suit them | charles-design-laws | Motion AnimatePresence | none yet | [creator recipe](../docs/category-recipes.md#personal-brand-creator-influencer) |
| Ticket you keep | Bought tickets become collectible cards with a tear animation and a wallet pass | charles-ux-animation | Motion | none yet | [gaming recipe](../docs/category-recipes.md#gaming-entertainment-music-nightlife) |
| Budget lens | Enter a monthly budget and a floor plan shows how much space it buys in each area | charles-design-laws | SVG, Motion | none yet | [real estate recipe](../docs/category-recipes.md#real-estate-general-agencies-developers-rentals) |
| Commute rings | Pick a workplace and travel-time rings recolour the map while far listings fade | charles-design-laws | Map, OpenRouteService or OSRM | none yet | [real estate recipe](../docs/category-recipes.md#real-estate-general-agencies-developers-rentals) |
| Calculator | An offer shown as a calculator the visitor adjusts | charles-design-laws | react-hook-form | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Comparison toggle | One switch flips between two plans or periods | animate | Motion | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |

## Layout and grid directions

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Editorial | Magazine feel: huge serif heads, white space, asymmetric grids, captioned crops | frontend-design, impeccable | CSS grid | none yet | [directions](../docs/design-directions.md#1-editorial) |
| Dark tech | Near-black base, one luminous accent, fine grid lines and little glow | frontend-design, impeccable | CSS | none yet | [directions](../docs/design-directions.md#2-dark-tech) |
| Soft glass | Light frosted panels over a slow moving gradient | frontend-design, charles-liquid-glass | CSS | none yet | [directions](../docs/design-directions.md#3-soft-glass) |
| Bold brutal | Raw grid, oversized type, hard edges and strong colour blocks | frontend-design, impeccable | CSS grid | none yet | [directions](../docs/design-directions.md#4-bold-brutal) |
| Warm craft | Earthy palette, grain, hand-drawn accents and real product photos | frontend-design, impeccable | CSS | none yet | [directions](../docs/design-directions.md#5-warm-craft) |
| Cinematic | Full-bleed video or 3D with chapters that pin and play | frontend-design, gsap-scrolltrigger | ScrollTrigger | none yet | [directions](../docs/design-directions.md#6-cinematic) |
| Swiss clean | Strict grid, lots of white, one strong colour, information first | frontend-design, impeccable | CSS grid | none yet | [directions](../docs/design-directions.md#7-swiss-clean) |
| Strict 12-column | Every block sits on a visible 12-column grid | impeccable, charles-design-principles | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Broken asymmetric | Blocks break the grid on purpose | impeccable, charles-design-principles | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Bento | Mixed-size tiles in one block | impeccable, charles-design-principles | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Magazine spreads | Two-page style spreads of image and text | impeccable, frontend-design | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Single column with breakouts | A narrow reading column with wide media breaking out | impeccable | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Full-bleed bands | Edge-to-edge bands of colour or media | impeccable | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Cards on a moving rail | Price or offer cards on a rail | gestures | CSS scroll snap | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Table with one highlighted row | A plain price table where one row stands out | charles-design-tips | HTML table | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Stepped staircase | Offers rise like steps from small to large | impeccable | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| One big offer plus extras | A single large offer with small add-ons beside it | impeccable | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Menu-style price list | Prices on dotted leaders like a printed menu | better-typography | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Wall of names | Names fill a wall as you scroll | gsap-scrolltrigger | ScrollTrigger | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Ticker | Proof runs on a moving line | animate | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Logos in a grid | Client or partner logos on a calm grid | impeccable | CSS grid | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Quote carousel | Real quotes one at a time | gestures | Motion | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Proof timeline | Credentials laid out in time order | impeccable | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Numbered ledger | Proof as a numbered list of facts | better-typography | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Stamped badges | Credentials shown as stamps | impeccable | SVG | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Promise ledger | Each promise paired with a measured figure and the project that proves it | hallmark, antislop-copywriting | CSS | none yet | [construction recipe](../docs/category-recipes.md#construction-engineering-manufacturing) |
| First visit minute by minute | Real room photos on a short timeline of what happens and when | hallmark | CSS | none yet | [health recipe](../docs/category-recipes.md#health-clinic-dental-wellness-fitness) |
| Live area map | Postcode districts of jobs done this year, never addresses | hallmark | Map | none yet | [trades recipe](../docs/category-recipes.md#trades-and-home-services-plumbers-electricians-builders-landscapers) |
| Section types | Hero variants, logo marquee, problem and solution, bento, pinned walkthrough, horizontal gallery, steps, numbers band, comparison, case studies, team, FAQ, pricing, interactive form, map and contact, closing CTA | hallmark, design-taste-frontend | Per section | none yet | [directions](../docs/design-directions.md#section-variety) |

## Type and colour directions

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Grotesk with serif | A grotesk paired with a serif | better-typography, impeccable | CSS fonts | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Condensed display with humanist | A condensed display face over a humanist body | better-typography | CSS fonts | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Mono accents | Mono type for labels, numbers and prices | better-typography | CSS fonts | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| One variable family | A single variable family does every job | better-typography | Variable font | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Slab with sans | A slab serif paired with a sans | better-typography | CSS fonts | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Script accent | A script face used sparingly | better-typography | CSS fonts | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Giant type, small body | The name set at hero size over quiet body text | better-typography, frontend-design | CSS clamp | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Light serif, no bold | One light serif display with small caps labels for facts | better-typography | CSS fonts | none yet | [luxury recipe](../docs/category-recipes.md#luxury-real-estate-villas-premium-interiors) |
| Local identity as the system | Postcode, coordinates or tide table become the type motif and live data | frontend-design | CSS, live data | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| The event's own medium | Thermal footage, a melting wordmark, a waveform or a projector flicker as the effect | frontend-design, charles-hero-effects | CSS, WebGL | none yet | [travel recipe](../docs/category-recipes.md#travel-hotel-tourism-events) |
| One strong accent on neutral | A neutral site with one accent colour | better-colors | CSS tokens (OKLCH) | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Duotone photos | Photos toned in two brand colours | better-colors | CSS filters, blend modes | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Dark site with one light section | A dark site where one section turns light | better-colors, charles-color-analysis | CSS tokens | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Colour per section | Each section takes its own colour | better-colors | CSS tokens | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Monochrome plus photography | No colour except the photos | better-colors | CSS | none yet | [uniqueness](../docs/uniqueness.md#menus-extend-them-never-shrink-them) |
| Palette from the place | Colours sampled from the food, the room or the materials, never a template | better-colors, charles-color-analysis | CSS tokens | none yet | [restaurant recipe](../docs/category-recipes.md#restaurant-cafe-bakery-bar) |
| Easing and timing tokens | One set of curves and durations shared by CSS and GSAP, scaled by brand feel | charles-ux-animation | CSS variables, CustomEase | none yet | [motion](../docs/motion.md#easing-tokens) |

## Phone versions

| Name | What it does | Skills | Library | Prompt | Doc |
|---|---|---|---|---|---|
| Phone vs desktop version of one section ([demo](media/phone-desktop.gif)) | The same section designed twice: a full effect on desktop and a calm version on the phone | mobile-native, gsap-core, impeccable | gsap.matchMedia | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Shorter pin | Pins on phones run half the distance or become stacked panels | gsap-scrolltrigger | ScrollTrigger | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Swipe rail | A sideways gallery becomes a native snap rail with the next card peeking | gestures, mobile-native | CSS scroll snap | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Calm parallax | Half the distance or none, never on text | gsap-scrolltrigger | ScrollTrigger | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Cursor effects off on touch | Tap states, idle loops or scroll versions replace cursor effects | mobile-native, animate | CSS hover media query | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Hover content shown | Hover reveals show by default, on scroll or on tap with a visible cue | mobile-native | CSS | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Loop instead of scrub | Scroll-scrubbed video becomes a short loop or a poster | mobile-native | Video | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Lighter 3D | Lower pixel ratio, fewer objects, no postprocessing or a pre-rendered video | threejs-performance | R3F | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Mega type that still fits | Giant words stay big with clamp, hand breaks or a marquee | better-typography | CSS clamp | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Media-first split hero | Media goes first at full width with a calm crop, text over or below | impeccable | CSS object-position | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| One-column rhythm | Bento grids become one column in a big, small, small, big rhythm or a swipe rail | impeccable | CSS grid | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Phone menu | A full-screen or bottom-sheet menu that locks the page and closes on link, Esc or resize | gestures, mobile-native | Motion | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Stats in a 2 by 2 grid | Long stat rows fold into a square | impeccable | CSS grid | none yet | [responsive](../docs/responsive.md#desktop-effect-mobile-version) |
| Loader on phones | Fewer cards, a smaller radius, video only on tap and the skip button always in reach | cast, mobile-native | CSS 3D | [ring-loader-carousel](../docs/prompts/ring-loader-carousel.md) | [techniques](../docs/techniques.md#loader-becomes-the-hero) |
| Giant word on phones | A portrait crop with its own focal point and a smaller word still behind the subject | mobile-native | CSS blend modes | [subject-giant-word](../docs/prompts/subject-giant-word.md) | [techniques](../docs/techniques.md#subject-in-front-of-a-giant-word) |
| Flatter product wheel | A wider radius so neighbours stay off screen | animate | CSS | none yet | [techniques](../docs/techniques.md#product-wheel) |
