# StockFlow WMS

A mobile-first Warehouse Management System built with React (Vite) + TypeScript + Tailwind CSS + Supabase.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and fill in your values
cp .env.example .env

# 3. Start the dev server (http://localhost:5173)
npm run dev
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `VITE_CLIENT_NAME` | Brand name shown in the navbar (e.g. `Ait Melloul Footwear`) |
| `VITE_CLIENT_LOGO_URL` | URL to a custom logo image (optional — falls back to StockFlow logo) |

---

## Supabase Schema

Run these migrations in the Supabase SQL editor before first use:

```sql
-- Core table (if not already created)
CREATE TABLE IF NOT EXISTS incoming_scans (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku         text NOT NULL,
  status      text NOT NULL DEFAULT 'pending', -- pending | confirmed | rejected
  quantity    integer NOT NULL DEFAULT 1,
  location    text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Shoe-specific columns (Phase 2)
ALTER TABLE incoming_scans ADD COLUMN IF NOT EXISTS size  TEXT;
ALTER TABLE incoming_scans ADD COLUMN IF NOT EXISTS color TEXT;
```

---

## Deployment on Railway

### One-time setup

1. Push this repo to GitHub.
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**.
3. Select your repository.
4. In the Railway project, open **Variables** and add:
   ```
   VITE_SUPABASE_URL=<your value>
   VITE_SUPABASE_ANON_KEY=<your value>
   VITE_CLIENT_NAME=Ait Melloul Footwear
   VITE_CLIENT_LOGO_URL=<optional>
   ```
5. Railway auto-detects `railway.json` and builds with Nixpacks.
6. The app is served by `npm run preview` on **port 3000**.
7. Railway auto-assigns a public URL — you can also add a custom domain under **Settings → Domains**.

### Build + preview locally (mirrors Railway)

```bash
npm run build
npm run preview   # http://localhost:3000
```

### Redeployment

Push a new commit to the linked branch — Railway redeploys automatically.

---

## Project Structure

```
src/
  assets/          # Logo and static images
  lib/
    supabaseClient.ts
  pages/
    Receiving.tsx  # Module 1 — Warehouse Receiving
    Dashboard.tsx  # Module 2 — placeholder
  modules/
    warehouse-receiving/
  App.tsx
  main.tsx
```
