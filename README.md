# desicion-makers-test

Static preview for the Decision Makers trust matrix.

## Run locally

```bash
npm run dev
```

Then open:

```text
http://127.0.0.1:4173/trust-matrix-challenge.html
```

The server also supports:

```bash
npm run preview
npm start
```

## Cloud hosting

The preview server is dependency-free and respects cloud host settings:

- `PORT`: uses the platform-provided port when present.
- `HOST`: optional host override.

On static hosts such as GitHub Pages, serve the repository root and open:

```text
/trust-matrix-challenge.html
```
