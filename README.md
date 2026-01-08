# APPLIX v5 — Next.js (AI Suite + NFC Studio + Admin SaaS)

## ✅ Ce que contient le projet
- **Landing**: `/`
- **App** (layout SaaS): `/dashboard`, `/ai`, `/nfc`, `/admin`
- **IA App**: UI mobile premium inspirée multi-modèles (Gemini/GPT/Claude simulés)
- **NFC Studio Pro**: **HTML exact** servi depuis `/public/nfc/studio-pro.html` et affiché dans `/nfc` (iframe)
- **API**: `/api/health`, `/api/admin/users`
- **DB**: Prisma + PostgreSQL schema + SQL brut

## 1) Prérequis
- Node 18+ (recommandé Node 20)
- Un PostgreSQL (Supabase ou Neon)

## 2) Lancer en local
```bash
npm install
cp .env.example .env
# mets DATABASE_URL (Postgres)
# mets NEXT_PUBLIC_GEMINI_API_KEY si tu veux activer Gemini côté client (voir note)

npm run prisma:generate
npm run prisma:push
npm run dev
```

## 3) Env vars
- DATABASE_URL=
- NEXT_PUBLIC_GEMINI_API_KEY=

> ⚠️ Note sécurité: pour un vrai produit, **ne mets pas la clé Gemini côté client**. Utilise un **route handler** (`/api/ai/chat`) pour proxy + quotas.

## 4) Deploy Vercel
Voir le guide pas-à-pas ci-dessous (dans chat).
