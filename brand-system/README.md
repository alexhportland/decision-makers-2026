# Portland Brand System

Central source of truth for Portland visual tokens and generated outputs for reuse across projects.

## Repository Structure

```text
brand-system/
  src/
    brand-tokens.json            # Canonical source of truth (edit this)
    brand-guidelines-pack.md     # Human-readable guidance
  dist/
    brand-tokens.json            # Generated artifact
    tokens.css                   # Generated artifact
    tokens.mjs                   # Generated artifact
  scripts/
    validate.mjs                 # Token schema checks
    build.mjs                    # Generates dist artifacts
  examples/
    tokens-demo.html             # Visual smoke test
```

## Local Setup

1. Open terminal in `brand-system`:
```bash
cd brand-system
```

2. Validate token structure:
```bash
npm run validate
```

3. Build generated artifacts:
```bash
npm run build
```

4. Preview demo (from project root):
```bash
python3 -m http.server 4173
```
Then open:
- `http://localhost:4173/brand-system/examples/tokens-demo.html`

## Daily Workflow

1. Edit `src/brand-tokens.json`.
2. Run:
```bash
npm run release:check
```
3. Commit updated `src/` and `dist/` files.
4. Tag and release version.

## Versioning Policy

- `major`: breaking token renames/removals.
- `minor`: additive tokens (non-breaking).
- `patch`: value adjustments and docs fixes.

## Publishing Options

### Option A: Private npm package (recommended)

1. Update `package.json`:
   - Set `"private": false`
   - Set `"publishConfig": { "access": "restricted" }` (if using npm org private package)
2. Authenticate:
```bash
npm login
```
3. Publish:
```bash
npm publish
```

### Option B: GitHub Packages

1. Update `package.json` name to include your scope, e.g. `@portland/brand-system`.
2. Add `.npmrc` in repo:
```ini
@portland:registry=https://npm.pkg.github.com
```
3. Authenticate with `read:packages` and `write:packages` token.
4. Publish:
```bash
npm publish
```

## Consuming in Other Projects

### Install
```bash
npm install @portland/brand-system
```

### CSS usage
```css
@import "@portland/brand-system/tokens.css";
```

### JS usage
```js
import tokens from "@portland/brand-system/tokens.mjs";
```

### JSON usage
```js
import tokens from "@portland/brand-system/tokens.json";
```

## Change Management

- Keep `src/brand-tokens.json` as the only editable token source.
- Never hand-edit files in `dist/`.
- Require design + engineering review on token PRs.
- Add release notes listing renamed or deprecated tokens.

