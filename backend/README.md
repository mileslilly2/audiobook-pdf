# Backend (Render, Node/Express)

This service runs on Render (or any Node host) and:

- Accepts file uploads at `/process`
- Extracts text from PDF/EPUB
- Calls Grok TTS using a BYOK key (`grokKey` form field)
- Stitches audio chunks into one file (placeholder for now)
- Returns a placeholder URL (you can replace with Supabase storage upload)

## Environment

Create `.env`:

```bash
PORT=8080
GROK_API_KEY="optional_default_key"
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE"
STRIPE_SECRET_KEY="sk_test_or_live"
```

Deploy this folder as a Web Service on Render.
