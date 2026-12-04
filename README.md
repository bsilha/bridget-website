# bridgetsilha.com

Personal portfolio for Bridget Silha, built with [Astro](https://astro.build) and Tailwind CSS. Hosted on Netlify.

The site ships about 1.6 KB of JavaScript, all inlined: the phone menu (a native `<details>` element, so it works without JavaScript), the active-section highlight in the nav, and the governance-chain tabs. Without JavaScript, every section still shows; the two chains simply appear one after the other.

## Editing content

All the words, links, and photos live in `src/data/`. You rarely need to touch the components.

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Headline links (résumé, calendar, LinkedIn, GitHub), "Currently" line, headline stats, nav |
| `src/data/resume.json` | Experience, education, certifications, skills (shown in the Experience section) |
| `src/data/projects.ts` | The featured AI governance project and the "Earlier work" cards |
| `src/data/beyond.ts` | Beyond the Data photos and the recipe link |
| `public/Bridget_Silha_Resume.pdf` | The downloadable résumé. Replace this file to update it. |

## Adding a section

Wrap new content in the shared `Section` component so spacing, page width and backgrounds stay consistent:

```astro
<Section id="talks" tone="mist">
  <h2 class="section-title">Talks</h2>
  ...
</Section>
```

`tone` is one of `plain` (default), `mist`, `mark` (highlighter wash) or `ink` (dark band). Add `divider` for a hairline above two plain sections in a row.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
npm run check    # type and template checks
```

## Deploying

Netlify reads `netlify.toml`: it runs `npm run build` and publishes `dist/`. Every pull request gets a Netlify preview link; merging to `main` updates the live site.

The contact form uses Netlify Forms. Submissions appear in the Netlify dashboard under **Forms**, where email notifications can be turned on.

## Regenerating the link-preview image and icons

```bash
node scripts/make-images.mjs
```
