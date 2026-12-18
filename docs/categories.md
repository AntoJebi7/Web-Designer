# Business categories

The agent reads the business, picks its category here and gets a starting design without asking. Each row gives a direction from [design-directions.md](design-directions.md), a signature hero idea, the sections that sell in that category, the main conversion and words to search a reference library with.

These are starting points. Vary palette, type and the signature inside them so two sites in one category never look alike.

| Category | Direction (first choice / second) | Signature hero ideas | Sections that sell | Main action | Reference search words |
|---|---|---|---|---|---|
| Restaurant, cafe, bakery, bar | Warm craft / Cinematic | Ingredient or dish video, flavour slider that floods the screen in colour, steam or pour loop | Menu highlights, the space, story, hours and map, reviews, events | Reserve, order, call | food, drink, restaurant, slider |
| Real estate, property, interiors | Cinematic / Editorial | Scroll-scrubbed fly-in to a home, day to night light switch, inset-frame video | Listings or projects, location, floor plans, process, agent, enquiry | Book a viewing | real estate, architecture, home |
| Construction, engineering, manufacturing | Swiss clean / Cinematic | Scroll-scrubbed aerial video, giant numbers, crane or machine 3D | Capabilities, projects with numbers, certifications, process, industries | Request a quote | construction, industry, logistics |
| Logistics, transport, automotive | Cinematic / Dark tech | Video climbing from vehicle to sky, route line drawing on scroll | Services, network map, fleet, tracking, case studies | Get a quote | cars, industry, freight |
| SaaS, AI, software, developer tools | Dark tech / Swiss clean | Particle or shader logo, live product UI mockup, typed agent voice | Product walkthrough (pinned), features bento, integrations, pricing, security, FAQ | Start free, book a demo | SaaS, AI, tech, dashboard |
| Finance, fintech, crypto, insurance | Swiss clean / Dark tech | Count-up numbers, glass cards over slow gradient, data line drawing | Products, rates or fees, trust and regulation, calculator, FAQ | Open an account, get a quote | finance, crypto |
| Agency, studio, freelancer, portfolio | Bold brutal / Editorial | Giant name as image, cursor image trail, laptop dive into the work | Selected work (stacking cards), services, process, clients, contact | Start a project | agency, portfolio, creative |
| Fashion, retail, streetwear, beauty products | Bold brutal / Editorial | Runway lookbook in depth, product 3D turntable, marquee of drops | Collections, product grid, lookbook, story, stockists | Shop now | fashion, store, product |
| Health, clinic, dental, wellness, fitness | Soft glass / Warm craft | Calm inset video, soft glass booking card, before and after spotlight mask | Treatments with prices, practitioners, how a visit works, insurance, FAQ, booking | Book an appointment | health, wellness, clinic |
| Education, courses, coaching | Soft glass / Bold brutal | Rotating word slot for outcomes, course cards in a depth carousel | Programmes, outcomes, curriculum, mentors, schedule, fees, FAQ | Apply, enrol | education, course |
| Travel, hotel, tourism, events | Cinematic / Editorial | Pill window opening onto a video, scene switcher between locations | Rooms or trips, experiences, gallery, location, reviews, booking | Book now | travel, hotel, landscape |
| Local services (salon, repair, cleaning, legal, accounting) | Warm craft / Swiss clean | Bold headline with a real photo in an inset frame, live "open now" badge | Services with prices, areas served, why us, process, reviews, FAQ | Call, WhatsApp, book | local, service, hero |
| Non-profit, community, NGO | Warm craft / Editorial | Scroll-linked manifesto reveal, real photo story | Mission, impact with real numbers, stories, get involved, donate | Donate, volunteer | story, editorial |
| Personal brand, creator, influencer | Bold brutal / Cinematic | Magnetic 3D portrait, arched row of video cards | About, content, collaborations, media kit, contact | Work with me | creator, portfolio |
| Gaming, entertainment, music, nightlife | Dark tech / Bold brutal | WebGL scene, glitch or scramble type, video hero with sound off | Releases or events, lineup, trailer, community, tickets | Get tickets, play | gaming, 3D, entertainment |

## Category recipes

Detailed recipes for categories where the motion style is the product. Use the values as they are, then vary palette, type and the hero signature.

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

## When the category is unclear

1. Read the business's own site, social profiles and map listing.
2. Choose the category its customers would search under, not the one it calls itself.
3. If it spans two, pick the one tied to the main action.
4. Record the choice and the reason in `DESIGN.md`.
