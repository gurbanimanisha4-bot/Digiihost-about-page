# AG_AboutPage — DiigiiHost Frontend Assignment

A responsive React + Tailwind CSS implementation of the "About AG" one-page design, built as part of the React Developer assignment for DiigiiHost.

Live Demo: https://diggihost.netlify.app/

## Tech Stack

- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS v4
- react-icons

## Getting Started

Clone the repo and install dependencies:

```bash
git clone <your-repo-url>
cd my-app
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
  components/     # One component per section (Hero, Journey, Gallery, etc.)
  assets/         # Images exported from Figma
  App.tsx         # Sections composed in page order
  index.css       # Tailwind import + theme tokens
```

Each section of the page (Hero, Journey, Office Banner, Gallery, Philosophy,
Stronger Brand, Brands List, Soul Behind, Manifesto, What People Say, Next
Chapter, Quote Box, Footer) is built as its own component under
`src/components/`, and assembled in order inside `App.tsx`. This keeps each
section easy to review, edit, and reuse independently.

## My Approach

- Duplicated the Figma file into my own drafts and inspected each section's
  layer properties (font size, color, spacing) to match the design as
  closely as possible.
- Exported the images/logos used in the design directly from Figma into
  `src/assets/` and referenced them locally rather than using placeholders.
- Used Tailwind utility classes throughout, with a few arbitrary values
  (e.g. `text-[#052C27]`) where I needed to match exact hex colors from
  Figma that didn't already exist as a reusable token.
- Kept the layout responsive with Tailwind's `sm:` / `md:` / `lg:` breakpoints
  on every section, checked at mobile, tablet, and desktop widths.
- Added hover/transition effects (e.g. on nav links, testimonial cards,
  and CTA buttons) to reflect the interactions shown in the Figma prototype.

## Assumptions

- Only the "DiigiiHost" entry in the Brands list has a dedicated logo image
  in the Figma file; the remaining brand entries in that list are text-only
  by design, so no placeholder logos were added for them.
- Where the prototype didn't specify an exact transition duration/easing,
  I used standard, subtle Tailwind transitions to keep interactions
  consistent across the page.

## Challenges

- Getting the two-line heading in the "Stronger Brand" section to align
  opposite ways (one line left, one line right) required breaking the
  heading into separate `<span>` blocks instead of a single text block.
- Ran into a case-sensitivity issue with a couple of image imports
  (e.g. `cube.png` vs the actual file `Cube.png`) that worked locally on
  Windows but would have failed a production build on Linux-based hosts
  like Vercel/Netlify. Renamed the imports to match the exact asset
  filenames to avoid a broken deploy.
- Balancing spacing between stacked sections took a few passes — since
  each section has its own top/bottom padding, two sections next to each
  other can add up to a larger gap than intended, so padding was tuned
  per-section rather than left uniform.
