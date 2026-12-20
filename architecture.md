# Architecture and Design

## Architecture
- Single-page React + TypeScript application using the initialized Webdev project's Vite frontend and static runtime.
- `client/src/pages/Home.tsx` contains the page content and small interactive navigation state; global visual styling lives in `client/src/index.css`.
- `public/manus-routes.json` declares the `/` route for the Webdev Preview route manifest.
- No server, database, authentication, external user data, or form backend is required. Contact is a `tel:` link.

## Design direction
- **Design movement:** Contemporary editorial portfolio design, adapted from the supplied Framer/Dribbble reference.
- **Core principles:** Personal but not presumptive; generous space and clear hierarchy; editable work areas; approachable and responsive.
- **Color philosophy:** Warm ivory and ink create a quiet canvas; deep forest green signals focus and confidence; soft chartreuse is a small energetic accent.
- **Layout paradigm:** Wide left-aligned editorial hero paired with a portrait placeholder; subsequent sections use alternating text and work rows, fine rules, and open negative space rather than a generic centered card grid.
- **Signature elements:** Large serif italic phrase; a frame with a bold SD monogram marking the photo placeholder; a small acid-lime round accent and numbered section labels.
- **Interaction philosophy:** Clear anchor navigation, direct contact action, restrained hover/focus responses. No interaction should imply nonexistent portfolio content.
- **Animation:** Short, subtle reveal/hover transitions only; respect `prefers-reduced-motion` and retain legibility without animation.
- **Typography system:** Manrope for interface/body text and DM Serif Display for expressive editorial headings. Use a compact uppercase label style for metadata.
- **Brand essence:** A student's evolving portfolio for sharing what they are learning and making; curious, grounded, thoughtful.
- **Brand voice:** Clear and personal, without inflated claims. Examples: “A student, learning by making.” / “A few things I’m exploring—more soon.”
- **Wordmark & mark:** A custom typographic SD monogram in a rounded outlined square, paired with the full name.
- **Signature brand color:** Forest green `#285849`, supported by chartreuse `#D6F06A`.
