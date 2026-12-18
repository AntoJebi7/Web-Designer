# Category recipes, batch 2

Five category recipes in the same format as the real estate recipe. Values are written for Next.js + Tailwind + GSAP ScrollTrigger + Lenis + Motion + R3F. Research date: December 2026. Each recipe is followed by the real sites and pages it was built from.

---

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

**Sources**

- Quynh Folio, Awwwards SOTD 17 Dec 2026: https://www.awwwards.com/sites/quynh-folio (site: https://quynh.moe/). Horizontal layout, single accent `#FF5610`, preloader, playground, light and dark mode, 404 page. GSAP, Lottie and Vite
- No Mercy Michel, Awwwards SOTD 16 Dec 2026: https://www.awwwards.com/sites/no-mercy-michel (site: https://no.merci-michel.com/). The studio site is a fight game in WebGL and Three.js, two colours `#06285A` and `#FD8636`
- Kocoro Studio, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/kocoro-studio (site: https://kocoro.co/). Hero eclipse, manifesto, menu and page transition, home curtains, journal list
- Panko Studio, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/panko-studio (site: https://www.panko.dk/). Restrained portfolio across identity, product and design systems
- The Meridian Bureau, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/the-meridian-bureau. Founders on the home page and a free visibility check as the lead tool
- Awwwards Design Agencies category: https://www.awwwards.com/websites/design-agencies/
- recent.design feed (portfolio timeline with previews, case study transition, low fps drag carousel, shader page transition): https://recent.design

---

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

**Sources**

- Palace Skateboards, Awwwards Honorable Mention 25 Oct 2026: https://www.awwwards.com/sites/palace-skateboards (site: https://palaceskateboards.com/). Built for weekly high-traffic drops plus an editorial platform, black and white palette, a glass 3D logo moment
- Deadly Ponies, Awwwards Honorable Mention 9 Oct 2026: https://www.awwwards.com/sites/deadly-ponies (site: https://deadlyponies.com/). Luxury lifestyle commerce, black and white, product and collection pages as the focus
- MIU MIU A House that we shaped, Awwwards SOTD 25 Aug 2026: https://www.awwwards.com/sites/miu-miu-a-house-that-we-shaped (site: https://immersivebags.miumiu.com/). Explore a house and interact with objects (colours, matelassé, viewmaster) to discover the bags; WebGL and Three.js; `#0C0F60` and `#265ADF`
- Outfit, Awwwards SOTD 11 May 2026: https://www.awwwards.com/sites/outfit (site: https://outfit.hellohello.is/). Empty bag state, bag list, product hover animation
- THEBE MAGUGU, Awwwards nominee Nov 2026: https://www.awwwards.com/sites/thebe-magugu (site: https://thebemagugu.com/). Collections archive as a bookshelf, draggable moodboard, cast roll call
- Selva Del Rey, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/selva-del-rey (site: https://selvafragrances.com/). A dark jungle journey through three scents with an AI fragrance concierge
- Awwwards Fashion category: https://www.awwwards.com/websites/fashion/

---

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

**Sources**

- Roveia Health, Awwwards Honorable Mention 11 Oct 2026: https://www.awwwards.com/sites/roveia-health (site: https://www.roveia.com/). Calm clinical white, orbital service navigation, hero video scroll reveal, horizontal video testimonials, gradient wave footer; `#FFFFFF` and `#218AFF`
- Zirconia: A look behind the white gleam, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/zirconia-a-look-behind-the-white-gleam (site: https://zirconia.mesenka.com/). Scroll from a smile into a zirconia crown down to its atoms, narrated, in two languages
- Function Health, Awwwards Honorable Mention 9 Jul 2024: https://www.awwwards.com/sites/function-health (site: https://www.functionhealth.com/). Results tracked over time, people biomarker cards
- Bevel Health, Awwwards Honorable Mention 11 May 2026: https://www.awwwards.com/sites/bevel-health (site: https://www.bevel.health/). Wearable data turned into "one clear next step"
- Ayurvedic consultation site, Awwwards nominee Nov 2026: https://www.awwwards.com/sites/vaishali-ayurvedic-consultatio (site: https://www.vaishaliayurveda.com/). Interactive constitution quiz, wellness journal, consultation requests
- Phive Clubs, Awwwards SOTD 5 Aug 2025: https://www.awwwards.com/sites/phive-clubs. Premium gym, `#FFE000`, class timetable, class modal, responsive type animation, multi-slide header
- Awwwards Health category: https://www.awwwards.com/websites/health/

---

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

**Sources**

- CambriLearn, Awwwards nominee Nov 2026: https://www.awwwards.com/sites/cambrilearn (site: https://cambrilearn.com/). Bold type, playful learning imagery, colour-coded curriculum cards, navigation written for parents
- Pedagogia Parma, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/pedagogia-parma (site: https://pedagogiaparma.it/en/). Four puzzle pieces lock into a notebook cover, then the method opens page by page, drawn by hand
- Design Education Series, Awwwards SOTD 25 Jun 2024: https://www.awwwards.com/sites/design-education-series-r (site: https://des.obys.agency/). Lessons on design principles, preloader, "skeleton mode" that exposes the layout; `#17191A` and `#F2F2F2`
- London Film School, Awwwards Honorable Mention 12 Nov 2026: https://www.awwwards.com/sites/london-film-school (site: https://lfs.org.uk/). Navigation and layout praised for an institution site
- AIProofMe, Awwwards nominee Nov 2026: https://www.awwwards.com/sites/aiproofme (site: https://aiproofme.ai/). Hero gauge, per-occupation score pages, search across 2,142 majors
- Awwwards Culture and Education category: https://www.awwwards.com/websites/culture-education/

---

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

**Sources**

- White Desert, Awwwards SOTD 11 Sep 2026: https://www.awwwards.com/sites/white-desert (site: https://white-desert.com/). Luxury Antarctic expeditions; camps, trip gallery, activities and trip product pages; `#1F2A44` and `#E9E7E1`; Next.js, GSAP and Vercel
- Kelvin Music Festival 2027, Awwwards Honorable Mention 20 Oct 2026: https://www.awwwards.com/sites/kelvin-music-festival-2027 (site: https://kelvin.8b.com/). Festival filmed through thermal cameras; wordmark melting into a mirage, lineup posters dealt from a pile, a heat track archive scanner, heat halos between sections; `#F1EDE4` and `#110D19`
- Hotel 6000, Awwwards nominee Nov 2026: https://www.awwwards.com/sites/hotel-6000 (site: https://www.hotel6000.ch/en). The city postcode as the identity, playful type, bold colours, local art, getting here page
- Lithuania Travel, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/lithuania-travel-2 (site: https://lithuania.travel/). Accessible design system, search and filters, route page with map, regions map with seasonal highlights, trade hub
- Casa Tori Retreat, Awwwards nominee Dec 2026: https://www.awwwards.com/sites/casa-tori-retreat (site: https://casa-tori.com/). Japanese minimalism, stillness, reservations page
- Tandjung Sari, Awwwards Honorable Mention 5 Aug 2026: https://www.awwwards.com/sites/tandjung-sari (site: https://www.tandjungsarihotel.com/). Story-led boutique hotel with a foundation, products and journal
- The Pop-Up Hotel, Awwwards Honorable Mention 14 Jul 2026: https://www.awwwards.com/sites/the-pop-up-hotel (site: https://thepopuphotel.com/). Stays sold around major sporting and music events
- Awwwards Hotel and Restaurant category: https://www.awwwards.com/websites/hotel-restaurant/

---

### Notes on method

- Awwwards category pages and SOTD, Honorable Mention and nominee detail pages from 2024 to December 2026 were the main source, because they list each site's named elements, palette and stack.
- recent.design (https://recent.design) was scanned for current interaction patterns; it now leans towards components and motion studies more than whole sites, so it informed the hover, transition and cursor rows.
- Codrops (https://tympanus.net/codrops/hub/tutorials/) was checked for implementable techniques; no category-specific pages were needed beyond the standard Flip, clip-path and scroll-scrub patterns already in the recipes.
- CSS Design Awards, Siteinspire and MotionSites were not scraped in this pass; the Awwwards element names gave enough concrete signal for each category.
