# Links inventory

Every link, repo and tool name the user sent while this playbook was built. Each one is checked against the repo. Tracking and token query values are stripped. Checked on 18 December 2026.

Status key:

- **Covered:** the repo uses it in a doc.
- **Covered, source not named:** the content is in a doc but the link itself is not.
- **Research note only:** it sits in `research/notes/` but no doc in `docs/` uses it yet.
- **Private only:** saved in `references/private/` (git-ignored). That folder holds an empty `obsydian/` folder today, so nothing is private only.
- **Skipped:** left out on purpose, with the reason.
- **Missing:** not in the repo.

## Links the user sent

| Link (cleaned) | What it is | Status | Where in the repo |
|---|---|---|---|
| https://motionsites.ai/ | Prompt library of award-level site designs with a free Claude skill and an MCP | Covered | `docs/resources.md:9` and setup at `docs/resources.md:17`; `docs/craft.md:5` |
| https://github.com/AntoJebi7/Web-Designer | This playbook repo after its rename | Covered | It is this repo (git remote `AntoJebi7/Web-Designer`) |
| https://guipaulino.app/sites/full/ | A guide from a reel about building sites with the MotionSites skill and a master prompt | Covered, source not named | Install steps at `docs/resources.md:19`; photo to video hero trick at `docs/media.md:10`. The link only opens with a personal key, so it is left out on purpose (`docs/resources.md:21`) |
| https://obsydian.website/library | Library of 65 site and component prompts, 28 free | Covered | `docs/resources.md:10`; `docs/references.md:18`. The `references/private/obsydian/` folder is empty, so no free prompt is saved yet |
| https://aibuilderspace.substack.com/p/23-tools-to-build-websites-that-arent | Article listing 23 tools for sites that do not look AI-made | Covered, source not named | Its four new tools at `docs/resources.md:77` to `docs/resources.md:80`; Superdesign skipped at `docs/resources.md:86` |
| https://crazyui.com/motion | Gallery of 34 scroll and cursor motion pieces with prompts, 33 paid | Covered | `docs/resources.md:12`; `docs/references.md:17`; `docs/quality-standard.md:137` |
| https://engrlog.substack.com/p/free-3422-game-ready-3d-models-for | Post listing 3,422 free game-ready 3D models | Research note only | `research/notes/skills_audit_3d_media_research.md:296` (licence unverified) |
| https://www.avivashishta.com/blog/prompt-reel-ring-loader-that-opens-into-a-3d-carousel-hero | Prompt post: a loader ring that opens into a 3D carousel hero | Research note only | `research/notes/loader_hero_card_scenes.md:3` |
| https://www.avivashishta.com/blog/prompt-deal-cards-hero-a-deck-that-lifts-into-a-wheel | Prompt post: dealt cards that lift into a turning wheel | Research note only | `research/notes/loader_hero_card_scenes.md:3` |
| https://thinkingods.com/prompt-peacock | Prompt page: video hero where the bird passes in front of a giant word by blend mode | Research note only | `research/notes/video_blend_hero.md:3` |
| https://docs.google.com/spreadsheets/d/1pyDMLTOtmkTx5klKnZfI7h5FA0HG4wWj6Q0XuSZYmxQ/htmlview | Public sheet of 20 design polish tips linked to the charles skills | Covered, source not named | Tips at `docs/craft.md:103` (Final polish pass); skills at `docs/resources.md:71` to `docs/resources.md:75` |
| A client site used as the demo build target | A real business website | Skipped | Client sites never go in this public repo |

## Repos, skills and tools the user named without a full link

| Name as given | What it is | Status | Where in the repo |
|---|---|---|---|
| UI UX Pro Max skill | `nextlevelbuilder/ui-ux-pro-max-skill`: styles, palettes and font pairings | Covered | `docs/resources.md:54`; `agents/design-director.md:14`; `docs/brand.md:89` |
| 21st.dev MCP | Magic MCP for ready-made React components | Covered | `docs/resources.md:34`; `research/notes/agent_skills_and_mcps.md:18` |
| skills/design/charles-polish | `LemonFace0309/charles-skills`, polish skill | Covered | `docs/resources.md:73`; `docs/motion.md:229`; `docs/agents.md:40` |
| ai-design-skills from elaya designs | `elayadesign/ai-design-skills`, landing page design skill | Covered | `docs/resources.md:57` |
| getlayers.ai | Prompt library of cinematic templates and 3D scenes | Covered | `docs/resources.md:11`; `docs/3d.md:20` |
| eartchtojake text-to-cad | `earthtojake/text-to-cad`: parametric 3D models, GLB export and Blender renders | Research note only | `research/notes/skills_audit_3d_media_research.md:28` and section at line 87 |
| Repo from a reel screenshot | `github.com/Jishnu09-siuu/ECHO-WEBSITE`: editorial portfolio with OGL and StringTune | Covered, source not named | `docs/techniques.md:97` (no LICENSE file, so technique only) |
| Higgsfield (asked if it is paid) | Paid image and video generation service with a small free tier | Covered | `docs/media.md:10` as an example host for image to video. Its price is not written down |
| Microsoft Clarity | Free heatmaps, recordings and custom events | Covered | `docs/analytics.md:3`; `agents/growth-strategist.md:21` |

## From earlier sessions (summarised in the handoff note)

| Name | What it is | Status | Where in the repo |
|---|---|---|---|
| `zubair-trabzada/geo-seo-claude` | GEO audit skill | Covered | `docs/resources.md:63`; `docs/seo-geo.md:50` |
| `Cognitic-Labs/geoskills` | GEO audit skills | Covered | `docs/resources.md:63`; `docs/seo-geo.md:50` |
| Search Console regex reel | Filter comparison and pricing searches with high impressions and low clicks | Covered | `docs/seo-geo.md:56`; better version at `research/notes/growth_search_ai_visibility.md:119` |
| Anti AI cloning tool reel | Tool that poisons scrapers | Skipped | `docs/resources.md:156`: it hurts search and AI visibility |
| skills.sh | Directory of agent skills | Covered | `docs/resources.md:40` |
| `elayadesign/redesign-skill` | Skill for upgrading an existing site | Covered | `docs/resources.md:59` |
| SlopScan (slopscan.co) | Checks a live page for an AI-made look | Covered | `docs/resources.md:136`; `docs/quality-standard.md:193` |

## Could not be recovered

| Item | Status | Why |
|---|---|---|
| A reel screenshot pointing to 4 links | Missing | The reel sends its links only by direct message to people who comment. They were never shared here |
| A reel screenshot sent with "save this too" | Missing | The transcript holds only the image. Its subject is not recorded anywhere |

## Totals

- Found: 30 (12 links, 16 names and 2 screenshots with no link)
- Covered in a doc: 21 (4 of them do not name their source)
- Research note only: 5
- Private only: 0
- Skipped: 2
- Missing: 2

## Missing

Proposed one-line entries. Each names the doc it belongs in.

### Research note only: promote into a doc

1. **text-to-cad** in `docs/3d.md` (and a row in `docs/resources.md`): "`earthtojake/text-to-cad` (MIT): parametric product models from photos and measurements, GLB export and Blender turntables. Use for clean shapes such as bottles, jars, boxes and furniture. Turn telemetry off at install."
2. **Free game-ready 3D models** in `docs/3d.md`, free model sources: "engrlog post with 3,422 free game-ready models (engrlog.substack.com). Check each pack's licence first. Low-poly style suits playful brands more than premium ones."
3. **Loader becomes the hero** in `docs/techniques.md`: "Loader that becomes the hero: a real progress counter deals cards into a ring that opens into a draggable 3D carousel or lifts into a wheel. Studied from two prompt posts on avivashishta.com/blog."
4. **Blend mode video hero** in `docs/techniques.md`: "Video hero with a word behind the subject: `mix-blend-mode: darken` makes a darker moving subject pass in front of a giant word with no masks. Studied from thinkingods.com/prompt-peacock."

### Covered, but the source is not named

5. **Design tips sheet** in `docs/craft.md` under Final polish pass: "Source of the 20 polish tips: a public sheet that pairs with the charles skills (docs.google.com/spreadsheets/d/1pyDMLTOtmkTx5klKnZfI7h5FA0HG4wWj6Q0XuSZYmxQ/htmlview)."
6. **23 tools article** in `docs/resources.md` above the Hallmark row: "Hallmark, threejs skills, unslop-anything and genjutsu came from the aibuilderspace article on 23 tools for sites that do not look AI-made."
7. **Portfolio repo** in `docs/techniques.md:97`: "Source: github.com/Jishnu09-siuu/ECHO-WEBSITE (no LICENSE file, so technique only)."
8. **Higgsfield price** in `docs/media.md` next to line 10: "Higgsfield is paid beyond a small free tier. Generating through MCP always spends credits."

### Cannot be added

9. The 4 DM-only links from a reel and the second reel screenshot. Ask the user to paste the links if they get them.

The MotionSites guide on guipaulino.app stays unnamed. Its link only opens with a personal key. Its content is already in `docs/resources.md:19` and `docs/media.md:10`.
