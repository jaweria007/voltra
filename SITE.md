# VOLTRA — Premium Electric Vehicle Brand

> The Future Moves Quietly. A cinematic, editorial, Awwwards-inspired landing page for a futuristic EV company.

## Brand Identity

- **Personality**: Quiet confidence, ultra-premium luxury, minimal yet bold, cinematic editorial. Not a Tesla clone — think Apple × Polestar × Lucid × Nothing.
- **Colors**:
  - Background (near-black): `#050505`
  - Secondary background: `#101010`
  - Surface: `#171717`
  - Primary accent (electric blue): `#4FA8FF`
  - Secondary accent (silver): `#D9D9D9`
  - Highlight: `#FFFFFF`
  - Text secondary: `#8B8B8B`
  - Divider: `rgba(255,255,255,.08)`
- **Fonts**:
  - Headings: **Archivo** (700/800/900) — closest free match to PP Neue Montreal
  - Body: **Inter** (400/500)
  - Numbers/Stats: **Space Grotesk**

## Design System

- Max width 1440px, content width 1280px, section spacing 180px, 12-column grid.
- Motion: `cubic-bezier(.22,.61,.36,1)`, 0.7s, opacity / translateY / scale / blur. No bouncing.
- Film grain overlay (2–3% opacity), scroll progress line, frosted nav, magnetic buttons, count-up stats, masked image reveals, sticky scroll battery story.

## Pages

- **Homepage** (`index.html`) — single-page landing: Hero, Featured Models, Technology, Battery Experience, Interior, Performance Stats, Comparison, CTA, Footer.

## Recent Changes

- 2026-08-31: Swapped in the newly uploaded images. The 3 Technology cards now each use their own matching image (`Autonomous Vision.jpg`, `Quantum Drive System.jpg`, `Adaptive Intelligence.jpg`). Three Interior cards now use their matching images too (`sustainable material.jpg`, `immersive audio.jpg`, `hidden control.jpg`).
- 2026-08-31: Removed the "More Than Driving" (Experience) section and the "Voices / Trusted by Visionaries" testimonials section. Also removed the footer "Voices" link.
- 2026-08-06: Fixed the Battery Experience animation so the floating blue "energy dots" stay around the battery on tablet and mobile — they were previously spreading across the whole battery section because the battery wrapper lost its positioning on small screens.
- 2026-08-06: On tablet and mobile, the hamburger menu icon now sits on the right side of the navigation bar (previously it appeared in the middle).
- 2026-08-06: The Reserve Now button was removed from the top bar on tablet and mobile (it's still inside the hamburger menu). The laptop view now correctly shows the full desktop navigation, and on tablet/mobile the navigation bar stretches to fill the full screen width.
- 2026-08-06: The hamburger menu icon now only appears on tablet and mobile — on desktop and laptop the menu links show directly. The opened mobile menu links now use the same small uppercase style as the desktop links.
- 2026-08-06: In the footer on mobile, the Subscribe button now sits beside the email box (side by side) instead of below it.
- 2026-08-06: On mobile, the Performance stats (820 km, 980 hp, 2.8 sec, 305 km/h, 350 kW) are now centered on the screen instead of sitting to the left.
- 2026-08-06: Fixed the Battery Experience animation so the blue fill inside the battery never spills out of its container — even at 100% it stays neatly inside the shell (the fill's height is capped to the inner area).
- 2026-08-06: The "Technology" cards (Intelligence Behind Every Journey) and the "More Than Driving" cards now have rounded corners (16px) and appear one by one as you scroll to them — each card fades in just after the one before it.
- 2026-08-06: Section animations now play again every time you scroll back to them — if you scroll away and return to a section, its content re-animates (like the numbers and card reveals).
- 2026-08-06: Added an entrance animation to the hero — the car slides in from the right, then the VOLTRA wordmark fades in behind it, then the headline, description, and buttons fade in one after another.
- 2026-08-06: The 3 Featured Models card photos now fade/rise in from their own position as you scroll to them (no more slide from the side) — they reveal one by one as each card enters the screen.
- 2026-08-06: The count-up numbers now animate every time you scroll to them — in the "Engineered Without Compromise" stats section and in the 3 Featured Models cards (previously they only animated once on first view, then stayed static).
- 2026-08-06: On mobile (screens up to 640px) the "Drive Beyond Tomorrow." block now sits below the car with a small 24px gap instead of overlapping it, so it no longer covers the car. On desktop and tablet it keeps the fixed 78px overlap.
- 2026-08-06: Fixed the hero so the "Drive Beyond Tomorrow." headline, description, and buttons stay in one place on every screen size — they now overlap the car by a fixed 78px on desktop, tablet, and mobile (previously the overlap shifted between 74–84px depending on screen height).
- 2026-08-06: Fixed the hero so the gap between the "VOLTRA" wordmark and the car stays identical on every screen size. The car now overlaps the wordmark by the same proportion (2.125× the wordmark height) whether on desktop, tablet, or mobile — the wordmark and car shrink together but the composition never changes.
- 2026-08-06: All 3 model cards (Voltra One, X, R) now use the same "Voltra One" photo. The model spec numbers (Range, Power, Top Speed, Price) now count up as you scroll into view in all 3 cards, and they turn electric blue when you hover over them. Also removed the thin divider line above the model specs.
- 2026-08-06: The "The Future Starts Today." section (bottom Reserve CTA) now uses the uploaded background image (`public/The Future Starts Today bacground image.png`) with an 80% black overlay so the text stays readable.
- 2026-08-06: "The Future Starts Today." heading set to a fixed 80px and the black overlay on the CTA background image increased to 80%.
- 2026-08-06: All buttons now match the navbar button — same size (44px tall, 12px font) everywhere — and hover is a subtle fade to 82% opacity only (no lift, no shadow, no move-toward-cursor magnetic effect; removed the magnetic animation).
- 2026-08-06: Outline ("stroke") buttons now fill solid white with black text on hover (the solid white "primary" buttons keep the subtle fade).
- 2026-08-06: Removed the "Design That Endures" section. The nav "About" link now goes to the final Reserve section, and the footer "Design" link was removed.
- 2026-08-06: All content sections now use 120px of space above and below (previously varied between ~110–240px).
- 2026-08-06: Testimonial quote text is now electric blue (`#4FA8FF`) and set in **italic light** Archivo (weight 300, loaded the true light-italic font from Google Fonts).
- 2026-08-06: Removed the "01 / 03" counter below the testimonials carousel and set the italic quote text to a fixed 34px.
- 2026-08-06: Testimonial quotes are now set in **italic regular** Archivo (loaded the true italic font from Google Fonts), and the blue circular arrow buttons were made smaller (44px on desktop, 44px on mobile).
- 2026-08-06: "Voices / Trusted by Visionaries" rebuilt as a **single-quote carousel** — only one testimonial shows at a time, centered, with blue circular arrow buttons on either side to move between quotes, a 01/03 counter with hairline rules below, and arrow-key + swipe support. Replaced the editorial index-list version.
- 2026-08-06: "Voices / Trusted by Visionaries" section redesigned from a generic 3-column quote-card grid into a cinematic editorial **index list** — each testimonial is a full-width row with a numbered index (01/02/03), a large oversized quote, and the name + role right-aligned; rows are separated by thin hairlines, and on hover the row gets a subtle blue wash and the quote slides slightly right.
- 2026-08-06: "More Than Driving" cards now reveal their subtitle on hover — at rest the heading sits 30px above the card bottom with the subtitle hidden; hovering slides the heading up and fades the subtitle in below it.
- 2026-08-06: "More Than Driving" cards now use a black gradient at the bottom (transparent at the top, solid black near the bottom) so the card text stays easy to read over the photo. The photo fills the whole card.
- 2026-08-06: "More Than Driving" cards are now all the same width and height (equal to the smaller card size, 440px tall) and sit in a single horizontal row of 4 — removed the old mixed tall/small sizes.
- 2026-08-06: "More Than Driving" cards now use the "More Than Driving card" photo (`public/More Than Driving card.png`) on all 4 cards with a soft dark overlay — replaced the old plain gradient artwork. "Designed Around You" cards continue to use the updated "Designed Around You card image" photo.
- 2026-08-04: Renamed the 4th "Designed Around You" card to "Hidden Controls".
- 2026-08-04: The black overlay on the "Designed Around You" images is now 70% (was 40%). Also removed `loading="lazy"` from all technology and interior card images so they load right away instead of popping in late.
- 2026-08-04: Removed the dark gradient behind the "Designed Around You" card text — titles and descriptions now sit directly on the image.
- 2026-08-04: "Designed Around You" cards now use the "Designed Around You card image" photo on all 4 cards with a 40% black overlay. Removed the old gradient backgrounds, drawn lines, and colored graphics.
- 2026-08-04: Hero "Drive Beyond Tomorrow." headline is now a fixed 24px, and the VOLTRA wordmark is now the same bold weight (800) as the section headings.
- 2026-08-04: The "technology card image" in the Intelligence cards now bleeds out past the card — slightly wider than the card and poking a bit above the top edge, so it covers the card's top corners.
- 2026-08-04: Replaced the small SVG diagrams in the "Intelligence Behind Every Journey" cards with the "technology card image" photo (`public/technology card image.jpg`). Cards still stay equal height and aligned.
- 2026-08-04: Technology cards ("Intelligence Behind Every Journey") are now all the same height and width — the middle card is no longer offset downward, so all three cards start and end at the same point.
- 2026-08-04: Moved the hero image 30px higher and the headline/description/buttons block another 50px higher.
- 2026-08-04: Hero image widened by 100px (kept centered), the headline/description/buttons block moved 50px higher, and the "Scroll" indicator was removed.
- 2026-08-04: Moved the "2027 Electric Performance" label to sit directly on top of the VOLTRA wordmark, left-aligned with its left edge, and reduced it to 10px. Re-added the natural fade on the wordmark.
- 2026-08-04: Removed the fade mask on the VOLTRA wordmark — the wordmark now shows fully solid again.
- 2026-08-04: Hero rebuilt as a **Porsche-style luxury composition** — the VOLTRA wordmark is now thin (Archivo 300) with very wide letter-spacing, sitting directly above the car. The car image is sized to be exactly the same width as the wordmark (starts and ends where the text starts and ends), and the headline/description/buttons sit fully below the car with no overlap.
- 2026-08-04: Hero image shown at its **true size and proportions** (never stretched or cropped) throughout.
- 2026-08-04: Navigation upgraded — centered links (Models, Technology, Charging, Experience, About) with a Reserve Now pill button and circular menu icon on the right; top padding 32px, side padding 64px, max width 1600px; turns frosted after you scroll.
- (TBD): Rebuilt the site as the VOLTRA premium EV landing page from the uploaded brief + content docs.

## How to Customize

- **Colors**: Edit the CSS variables in `styles.css` (`:root`).
- **Fonts**: Change the Google Fonts `<link>` in `index.html` and the `--font-*` variables.
- **Copy**: Edit text directly in `index.html` (labels are simple, human-readable).
- **Vehicle artwork**: The cars are hand-drawn SVGs in `images/` (`vehicle-one.svg`, `vehicle-x.svg`, `vehicle-r.svg`).
- **Section text**: Every section has a clearly named `<section id="...">`.
