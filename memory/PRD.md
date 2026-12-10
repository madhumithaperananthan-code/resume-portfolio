# PRD: Madhumitha Perananthan Portfolio

## Original problem statement
Recreate the reference portfolio https://aahana-surya.github.io/ as closely as possible, replacing all content with the user's resume (Madhumitha_P.pdf). Keep the reference's design, layout, interactions and responsive behaviour. Don't invent facts, ask for missing assets, and remove every trace of the original owner. The user also asked for bolder, bigger text because the reference is hard to read on the dark background.

## User choices
- Photo: the user will upload it. Until then the porthole shows an "MP" placeholder (PROFILE.photo in data.js).
- Links: GitHub madhumithaperananthan-code, LinkedIn madhumitha-perananthan-8016b23b6. Projects have no links.
- Reports section is now "Achievements" (DSN panel listing hackathons) plus a "Mission Dossier" panel to download the resume.
- Experience stars: QPay internship, PSG win, Kongu win, HACKNEX'26 finalist.
- Interests: resume focus areas.
- Visual edit: the Orion formation was removed. The constellations are now Cassiopeia, Ursa Major, Cygnus and Leo.

## Architecture
React (CRA/craco), frontend only. three.js 0.160 sky scene (background shader, stars, dust, nebulae, Earth, moon, satellites, rocket launch, outer planets, meteors, project worlds in an ortho overlay). Lenis smooth scroll, framer-motion reveals, one shared RAF loop (src/portfolio/loop.js). Content lives in src/portfolio/data.js.

## Implemented (2026-12-10)
- Rocket-launch preloader with countdown, hero name letter reveal, orbiting satellite, 3D recede on scroll
- Reticle cursor, scroll rail, nav with smooth anchor scroll
- About: porthole, crew record, email/GitHub/LinkedIn
- Projects: 5 procedural 3D planets with hover readouts
- Achievements DSN panel and resume download
- Experience: swipeable constellations, plus a numbered legend on mobile
- Skills: draggable 3D tag sphere with filters, and a flat list on mobile
- Footer marquee, SVG favicon/logo mark, larger and bolder type

## Backlog
- P0: Swap in the real portrait when it is uploaded
- P1: Project links or screenshots if the user provides them
- P2: Engraved constellation art (reference uses Sidney Hall plates), bloom post-processing
