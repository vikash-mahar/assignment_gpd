# GharPadharo: Mini Property Rental Platform (Dehradun)

A small full-stack rental site. Seekers can browse, search and filter listings; a **demo-only** owner dashboard can add, edit and delete them. Both views read and write the same MongoDB collection.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · MongoDB · Next.js Route Handlers

## Setup

```bash
npm install
cp .env.example .env.local     # then paste your own MongoDB connection string
npm run seed                   # inserts 8 fictional Dehradun listings (re-runnable, resets the collection)
npm run dev                    # http://localhost:3000
```

A free MongoDB Atlas cluster is enough. In Atlas, allow your IP (or `0.0.0.0/0` for a demo) under Network Access.

### Deploy to Vercel
1. Push to GitHub and import the repo in Vercel.
2. Add `MONGODB_URI` and `MONGODB_DB` as environment variables.
3. Deploy, then run `npm run seed` once locally against the same database.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/properties` | Explore: search by title/locality, filter by type and max rent, reset |
| `/properties/[id]` | Details, with friendly states for missing/deleted/invalid ids |
| `/owner` | Demo owner dashboard: list, delete (with confirmation) |
| `/owner/new`, `/owner/[id]/edit` | Add and edit forms with server-side error display |

## API overview

| Method | Endpoint | Notes |
|---|---|---|
| GET | `/api/properties?q=&type=&maxRent=` | Filters combine with AND. `400` for a bad `maxRent` |
| POST | `/api/properties` | `201` on success, `422` with per-field `errors` |
| GET | `/api/properties/:id` | `400` bad id, `404` not found |
| PUT | `/api/properties/:id` | Same validation as POST |
| DELETE | `/api/properties/:id` | `404` if already gone |

**Server-side validation** (`src/lib/validation.ts`): title and locality required; type must be `PG`, `Hostel` or `Flat`; rent must be a positive number; image URL must be http(s); amenity and length limits. The client never decides what is valid.

## Project structure

```
src/app            routes and API route handlers
src/components     Header, Footer, PropertyCard, ExploreClient, OwnerDashboard, PropertyForm, States
src/lib            mongodb connection, query helpers, validation, types
scripts/seed.ts    seed script
```

## AI usage disclosure

I used an AI assistant (Claude) to plan the architecture and draft boilerplate, components and this README. I reviewed the code, and I can explain every file and make changes live. The server validation rules were exercised with a quick script (zero, negative, non-numeric rent, bad type, missing title, bad URL).

## Known limitations

- No authentication by design (out of scope); anyone can open the owner dashboard, which is labelled demo-only.
- Images are URLs only (no uploads). Seed photos are Unsplash links and need internet access.
- Search uses a case-insensitive regex, which is fine at this scale; a text index would suit a larger dataset.
- No pagination, since the brief only needs a small dataset.
- No automated test suite; I verified manually and with a type-check and production build.
