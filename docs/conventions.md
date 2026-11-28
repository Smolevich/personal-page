# Conventions

## Comments

Comment only what the code cannot say: why it is done this way and not the obvious way, a
non-local consequence, an external constraint. No restatements, no incident stories (those go
in the commit), one or two lines.

## Tests

Every behaviour change ships with a test in the same PR, and the test fails when the change is
reverted. Test what the page promises — a hidden contact is not in the markup, a case shows its
four STAR parts in order, every catalog block renders — not internal values.

## Data and blocks

- `schema/data.schema.json` is the contract with find-job and with people's agents. Add fields;
  do not change the meaning of existing ones.
- Every block type is in both `src/blocks/registry.tsx` and `blocks.json`.
- Blocks read only privacy-cleaned data (`virtual:page-data`); nothing imports `data/*.json`
  directly, or hidden fields would end up in the bundle.
- Styles use tokens from `src/theme/tokens.css` only, so every theme works.

## Dependencies

No runtime dependencies beyond React. A dev dependency needs a reason that survives being read
out loud (ajv: validating data at build time).

## Animation

Per-frame state lives in refs and the DOM, never in React state. The prerendered HTML shows a
figure's final state; motion is an enhancement that respects `prefers-reduced-motion`.
