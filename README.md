# Portfolio

Sean Cannon's design-engineer portfolio. Astro, TypeScript and React, built to static HTML.

## Run it

```sh
nvm use            # Node 24
npm install
npm run dev        # http://localhost:4321/portfolio/
```

## Check it

```sh
npm run check            # type check
npm run check:contrast   # every token colour pair against WCAG 2.2 AA
npm run build
npm run test:a11y        # axe on every page in both themes, plus a 320px reflow check
```

`npm run test:a11y -- --shots` also saves screenshots to `.impeccable/review/`.

## Where things are

- `src/tokens.ts`: design tokens. The single source for the CSS variables, the `/system` page and the contrast check.
- `src/components/`: Button, Tag, Card, KeyFacts, Figure, Callout, DataTable, Prose, Todo.
- `src/content/work/`: case studies, one MDX file each.
- `src/lib/url.ts`: every internal link goes through `url()` so the site works under `/portfolio`.
- `PRODUCT.md` and `.impeccable/surfaces/`: product context and the design direction.

Open items on a page are marked with the `Todo` component. `grep -r "data-todo" dist` should find nothing before publishing.

## Next

- [ ] Update the overall design of the site
- [ ] Finalize Learner Mobile details and wording (Sean writes this by hand)
- [ ] Add the Ad Tech UX design case study
- [ ] Add Notetaker details
