# product-launch

Modern product landing page starter: **Vite + React + TypeScript**, tuned for quick deploy on [Vercel](https://vercel.com).

## Requirements

- [Node.js](https://nodejs.org/) 18, 20, or 22+ (includes `npm`)
- A terminal
- A web browser

Check that Node is installed:

```bash
node -v
npm -v
```

## Run the page locally

From the project folder:

```bash
npm install
npm run dev
```

Leave that terminal window open. Then open:

[http://localhost:5173](http://localhost:5173)

You should see the Pulse landing page.

`npm start` does the same thing as `npm run dev`.

### If the page is blank

Do **not** open `index.html` by double-clicking it. This project needs the local server above. Opening the file directly shows an empty page.

Also confirm:

1. `npm install` finished without errors
2. `npm run dev` is still running
3. The browser address is `http://localhost:5173` (not a `file://` path)

## Other commands

```bash
npm run typecheck
npm run build
npm run preview
```

- `npm run typecheck` — check TypeScript with no errors
- `npm run build` — production build into `dist/`
- `npm run preview` — preview that production build at [http://localhost:4173](http://localhost:4173)

## Deploy

1. Import this repo in Vercel.
2. Framework preset: **Vite** — build command `npm run build`, output `dist`.
3. Or from CLI: `npx vercel` after `npm run build`.

## Customize

- **Copy & brand:** `src/App.tsx`, `src/App.css`, `index.html`
- **Waitlist:** Replace the `onSubmit` handler in `App.tsx` with your API or form service.
- **Favicon:** `public/favicon.svg`

## Scripts

| Command            | Description                          |
|--------------------|--------------------------------------|
| `npm install`      | Install dependencies                 |
| `npm run dev`      | Local dev server                     |
| `npm start`        | Same as `npm run dev`                |
| `npm run build`    | Typecheck, then production build     |
| `npm run preview`  | Preview production build             |
| `npm run typecheck`| Typecheck                            |
| `npm run lint`     | Typecheck (same as `typecheck`)      |

## License

Use and modify for your product.
