# select storefront

Persian, RTL laptop storefront built with Next.js App Router. Product, price, inventory, account, cart, and order data come from the existing commerce backend. The backend and admin panel are separate projects.

## Requirements

- Node.js 20.9 or later
- The commerce backend running at `BACKEND_URL` (defaults to `http://localhost:18880` for local development)

## Local development

```powershell
cd E:\select
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. To check a production build, run `npm run typecheck`, `npm run build`, then `npm run start`.

## Docker Compose

The storefront Compose file joins the existing `commerce-frontend-devbox-empty_default` network and reaches the backend as `http://backend:8080`. Start the backend's Compose stack first, then run:

```powershell
cd E:\select
docker compose up -d --build --wait
```

The storefront is then available at `http://localhost:3000`. Docker Compose is an optional runtime; the application can also run with Node.js.

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Server-rendered routes, route handlers, and page styles |
| `src/domain/` | Backend contract types and domain models |
| `src/lib/` | Server and browser API access, formatting, and helpers |
| `src/components/` | Shared storefront components and small interactive controls |
| `public/media/` | Storefront fonts and laptop imagery |
| `DESIGN.md`, `PRODUCT.md` | Design and product context |
| `_workspace_history/` | Recoverable earlier previews and setup artifacts; excluded from builds |

The browser API proxy uses `/api/v1/*` so session cookies remain on the storefront origin. Pages use Server Components by default. Interaction controls use Client Components where needed. The UI shows explicit empty and error states when the backend has no data or is unavailable; it does not invent catalog data.

Design skills are installed in the user's Codex skills directory at `C:\Users\bb8494\.codex\skills`, outside this project.
