---
name: Bridget Silha, the reviewed file
colors:
  ink: "#13172b"
  civic: "#2445c8"
  civic-dark: "#1a3399"
  mark: "#ffd23f"
  mark-soft: "#fff6d6"
  mist: "#eef1f7"
  muted: "#4a5368"
  rule: "#d6dbe6"
  on-dark: "#c9cfdb"
  white: "#ffffff"
typography:
  display-xl:
    fontFamily: Familjen Grotesk Variable
    fontSize: 72px
    fontWeight: 700
  display-lg:
    fontFamily: Familjen Grotesk Variable
    fontSize: 60px
    fontWeight: 700
  display-md:
    fontFamily: Familjen Grotesk Variable
    fontSize: 48px
    fontWeight: 700
  display-sm:
    fontFamily: Familjen Grotesk Variable
    fontSize: 36px
    fontWeight: 700
  lede-lg:
    fontFamily: Familjen Grotesk Variable
    fontSize: 32px
    fontWeight: 500
  title-lg:
    fontFamily: Familjen Grotesk Variable
    fontSize: 30px
    fontWeight: 700
  title:
    fontFamily: Familjen Grotesk Variable
    fontSize: 24px
    fontWeight: 700
  lede:
    fontFamily: Familjen Grotesk Variable
    fontSize: 24px
    fontWeight: 500
  label:
    fontFamily: Familjen Grotesk Variable
    fontSize: 18px
    fontWeight: 700
  body-lg:
    fontFamily: Public Sans Variable
    fontSize: 18px
    fontWeight: 400
  body-lg-strong:
    fontFamily: Public Sans Variable
    fontSize: 20px
    fontWeight: 600
  body:
    fontFamily: Public Sans Variable
    fontSize: 16px
    fontWeight: 400
  body-medium:
    fontFamily: Public Sans Variable
    fontSize: 16px
    fontWeight: 500
  body-strong:
    fontFamily: Public Sans Variable
    fontSize: 16px
    fontWeight: 600
  small:
    fontFamily: Public Sans Variable
    fontSize: 14px
    fontWeight: 400
  small-medium:
    fontFamily: Public Sans Variable
    fontSize: 14px
    fontWeight: 500
  small-strong:
    fontFamily: Public Sans Variable
    fontSize: 14px
    fontWeight: 600
  caption:
    fontFamily: Public Sans Variable
    fontSize: 12px
    fontWeight: 400
rounded:
  mark: 2px
  square: 3px
  control: 4px
  button: 6px
  card: 8px
  full: 9999px
spacing:
  "0-5": 2px
  "1": 4px
  "1-5": 6px
  "2": 8px
  "2-5": 10px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "14": 56px
  "16": 64px
  "20": 80px
---

# Design system: "the reviewed file"

The site should feel like a well-reviewed compliance file: calm, precise, and marked where it matters. The tokens above are the source of truth; they mirror the `@theme` block in `src/styles/global.css`, which is what the code actually uses. Change both together.

## Principles

- **The highlighter means something.** `mark` yellow marks what was reviewed, verified, or where you are. It appears only as a fill behind `ink` text or as a line on the `ink` background. Never use it for text on white (it fails contrast).
- **One bold thing.** The governance chain in the hero is the signature element. Everything around it stays quiet.
- **One motion.** The chain draws itself once on load and each step label is highlighted in turn. Nothing else moves on its own. Under reduced motion, nothing moves at all.
- **Sentence case, numerals, curly quotes.** See the copy rules in the README of the project plan.
- **One filled button per screen.** The filled civic-blue button is the primary action (Download résumé in the hero). Other actions, including the nav's Schedule a call, use the outlined style.
- **Each section adds new evidence.** Don't repeat the same achievement in more than one section; the AI tool is covered by the chain, Selected work and its own section, so Experience shows other work.
- **Avoid:** all-caps eyebrow labels, pill tags, identical card grids, one highlighted word in a headline, big-number stat strips, two-tone wordmarks, middle-dot meta strings.

## Color roles

| Token | Role |
| --- | --- |
| `ink` | Text, the dark bands (chain, contact) |
| `civic` | Links, primary buttons, the 19 correct-answer squares, focus ring on light surfaces |
| `civic-dark` | Hover state for `civic` |
| `mark` | Highlighter: chain step labels, the launch-decision line, focus ring on dark surfaces |
| `mark-soft` | Background of the human section (Beyond the data) |
| `mist` | Background of the AI tool spotlight |
| `muted` | Secondary text |
| `rule` | Dividers and hairlines |
| `on-dark` | Secondary text on `ink` |

Translucent overlays (header `white` at 90%, tab track `white` at 10%, photo caption gradient from black at 75%) are derived from these and are intentional.

## Type

- **Familjen Grotesk** (display): name, section titles, the hero line, chain labels.
- **Public Sans** (body): everything else. It is the U.S. Web Design System typeface.
- Body text never goes below 16px except secondary labels (14px) and photo captions (12px).

## Layout

- Page width: `max-w-6xl` (1152px) with 24px side padding, via the shared `Section` component.
- Sections: 80px vertical padding. Backgrounds come only from `Section`'s `tone` (`plain`, `mist`, `mark`, `ink`).
- Reading line length: about 65 characters for paragraphs.
- Breakpoints: phones and tablets share one layout (photo beside the name, governance chain vertical). Side-by-side layouts and the horizontal chain start at 1024px (`lg`).
