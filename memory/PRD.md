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

## Iteration 2 (2026-12-10)
- Portrait added to the About porthole (public asset URL in data.js)
- Constellations are now Cassiopeia and Cygnus only. A gold North Star (Polaris), joined by a dashed line, marks the Red Hat Linux Administrator Certification (global certification)
- Embroidered mission-patch badges on each achievement row (winner, finalist, 24H, code), plus a PDF patch on the resume row
- "Open a channel" contact section: pulsing beacon, one-tap mailto button, tap the address to copy it

## Iteration 3 (2026-12-10)
- North Star now shows the official title from the certificate, "Red Hat Certified System Administrator (RHCSA)", Dec 2025, with a "View credential" link that opens the certificate PDF. The link appears on desktop and in the mobile legend
- "Contact" added to the top menu (smooth-scrolls to #contact)
- "Transmission received" toast after tapping the email button: drifting satellite, signal waves, 3.2s countdown bar

## Iteration 4 (2026-12-10)
- Constellations rebuilt to 4, each with its own entries (formations.js has an `entries` field per formation):
  - Cassiopeia and Cygnus: QPay internship, PSG win, Kongu win, HACKNEX'26 finalist (original shapes restored, no Polaris attached)
  - Leo: Technosummit'26, DevSpark, Code-a-thon Ramakrishna, Code-a-thon CIT
  - North Star: a standalone gold star for the Red Hat RHCSA, with the View credential link
- The Achievements section stays a list (DSN panel with patches)

## Backlog
- P0: Project links or screenshots if the user provides them
- P2: Engraved constellation art (reference uses Sidney Hall plates), bloom post-processing
