# Audiobook Zero-Cost SaaS

This repo is structured for a **zero-hosting-cost** commercial audiobook app:

- **frontend/** – Next.js app for Vercel (marketing + dashboard, Stripe checkout UI, calls backend API).
- **backend/** – Node/Express API for Render (PDF/EPUB parsing, Grok TTS orchestration, audio stitching).
- **supabase/** – Example SQL schema for Supabase (users, projects).

## High-Level Architecture

- Frontend: Deploy `frontend/` to **Vercel** (Hobby).
- Backend API: Deploy `backend/` to **Render** (Free Web Service).
- Database & Storage: Use **Supabase** free tier.
- Billing: Use **Stripe** for subscriptions.
- TTS: BYOK (Bring Your Own Key) for **Grok TTS** (user provides their own key).

This keeps your monthly hosting cost at **$0** until you scale.
# audiobook-pdf
