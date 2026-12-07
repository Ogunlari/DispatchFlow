# DispatchFlow

Delivery operations platform with a React frontend and an Express + Prisma backend.

## Structure

- `frontend/` - Vite + React frontend
- `backend/` - Express API with Prisma and PostgreSQL

## Getting started

1. Install dependencies: `npm install`
2. Create `backend/.env` from the root template: `npm run env:setup` (or copy `.env.example` to `backend/.env` manually). The script will not overwrite an existing file.
3. In `backend/.env`, set `JWT_SECRET` to a long random value, set `EXTERNAL_ORDER_API_KEY` for external order imports, and fill the `CLOUDINARY_*` values only if you want Cloudinary uploads; leave them blank otherwise.
4. Start PostgreSQL: `docker compose up -d`
5. Generate Prisma client and migrate: `npm run prisma:generate -w backend` then `npm run prisma:migrate -w backend`
6. Seed sample data: `npm run prisma:seed -w backend`
7. Run both apps: `npm run dev`

Frontend: http://localhost:5173
API: http://localhost:5000/api

## External order import

External platforms or middleware can push orders with the API key from `EXTERNAL_ORDER_API_KEY`:

```bash
curl -X POST http://localhost:5000/api/integrations/orders \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_EXTERNAL_ORDER_API_KEY" \
  -d '{
    "source": "GLOVO",
    "externalReference": "DF-TX8PRNI7-69E",
    "customerName": "Efua Owusu",
    "customerPhone": "+233555000000",
    "pickupAddress": "12 Market Street",
    "dropoffAddress": "22 Airport Res. Area",
    "amount": 45,
    "paymentMethod": "CASH"
  }'
```

The import is idempotent per external reference. Imported orders get a normal DispatchFlow reference and can also be tracked using the external reference.

## Live rider location

Riders can open an active delivery in the rider portal and choose **Start sharing**. The browser sends GPS updates to `POST /api/riders/me/location`; dispatchers see the rider on the dashboard map and customers see the live location on the public tracking page. Stopping sharing clears the last known position.

## Deploy to Vercel

Deploy as two Vercel projects from the same repository.

### 1. Database

Use a hosted PostgreSQL database (Vercel Postgres/Neon, Supabase, or another provider). Use the pooled PostgreSQL URL as `DATABASE_URL` and the direct URL as `DIRECT_URL`. The backend build runs `prisma migrate deploy` automatically.

### 2. Backend project

- Root Directory: `backend`
- Framework Preset: Other
- Environment variables:
  - `DATABASE_URL` - pooled PostgreSQL URL
  - `DIRECT_URL` - direct PostgreSQL URL
  - `JWT_SECRET`
  - `JWT_EXPIRES_IN=7d`
  - `CLIENT_URL` - frontend production URL, or comma-separated URLs
  - `EXTERNAL_ORDER_API_KEY`
  - `NODE_ENV=production`
- Deploy. The API is available at `https://YOUR-BACKEND.vercel.app/api`.

### 3. Frontend project

- Root Directory: `frontend`
- Framework Preset: Vite
- Environment variables:
  - `VITE_API_URL=https://YOUR-BACKEND.vercel.app/api`
  - `VITE_MAP_REGION=Accra, Ghana`
- Deploy.

After both are live, update the backend `CLIENT_URL` to the frontend URL and redeploy the backend if needed. Seed the production database once with `DATABASE_URL` and `DIRECT_URL` set to the hosted database.

## Seed accounts

- Admin: `admin@dispatchflow.com` / `admin123`
- Dispatcher: `dispatcher@dispatchflow.com` / `dispatcher123`
- Rider: `rider1@dispatchflow.com` / `rider123`
