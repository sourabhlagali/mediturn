# MediTurn — Your Time. Your Turn Is.

**Intelligent Queue Management Platform** for Hospitals & Clinics, Banks & Financial Institutions, Government Offices, and Temples & Religious Organizations.

- **Live Web App & PWA:** https://mediturn-gcughgtj4-sourabhlagali.vercel.app
- **GitHub Repository:** https://github.com/sourabhlagali/mediturn

---

## Key Features

- **Customer Flow:** Discover organizations & branches (`/explore`), book digital tokens with duplicate-booking protection & emergency priority (`/book-token`), view QR pass (`/token-pass/[id]`), and track live queue position (`/queue-tracking`).
- **Staff / Counter Workspace (`/staff/workspace`):** Role-guarded calling terminal supporting **Call Next**, **Start Serving**, **Recall Token**, **Skip Token**, **Complete Service**, **Walk-In Token**, and **Pause/Resume Counter**.
- **Organization Admin (`/admin/dashboard`):** Live queue KPIs, Branch & Service creation, Counter status toggles, and privacy-first **Anonymous Crowd Intelligence (`SIMULATED DEMO FEED` — no facial recognition or biometrics)**.
- **Platform Super-Admin (`/super-admin/dashboard`):** Organization registry, approval/suspension controls, and live audit log.
- **Themes & Languages:** Light, Dark, and System themes + 7 languages (English, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు, मराठी, বাংলা).
- **Installable PWA + Native Ready:** Web App Manifest, Service Worker (`public/sw.js`), `/offline` fallback, and Capacitor `android/` + `ios/` native wrappers.
- **Supabase PostgreSQL + RLS:** Schema in `supabase/migrations/001_initial_schema.sql` with server-side `/api/health`, `/api/tokens`, and `/api/queue` Route Handlers.

---

## Demo Accounts (Local Demo Mode)

Open `/login` (password for all demo accounts: `demo1234`):

| Role | Email | Portal |
| --- | --- | --- |
| **Customer** | `patient@demo.mediturn.app` | `/dashboard` |
| **Staff** | `staff@demo.mediturn.app` | `/staff/workspace` |
| **Org Admin** | `admin@demo.mediturn.app` | `/admin/dashboard` |
| **Super Admin** | `superadmin@demo.mediturn.app` | `/super-admin/dashboard` |

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zustand, `next-themes`, `qrcode.react`
- **Backend / Database:** Next.js Route Handlers, Supabase (`@supabase/ssr`, `@supabase/supabase-js`), PostgreSQL with Row Level Security
- **Mobile / Native:** Installable PWA + Capacitor (`android/`, `ios/`)

---

## Run Locally

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open http://localhost:3000.
