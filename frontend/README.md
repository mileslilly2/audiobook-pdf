# Frontend (Next.js, Vercel)

This app:

- Serves marketing + dashboard pages
- Handles auth UI (you can wire to Supabase or any provider)
- Calls the backend API (on Render) for TTS and processing
- Shows pricing and upload UI

## Environment variables

Create `.env.local` with:

```bash
NEXT_PUBLIC_API_BASE_URL="https://your-backend.onrender.com"
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_or_test"
```

Deploy this folder to Vercel.
