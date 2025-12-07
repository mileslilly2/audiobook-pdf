# Deployment Notes (Zero-Cost Architecture)

## Frontend (Vercel)

1. Go to https://vercel.com and create a new project from the `frontend/` folder.
2. Set environment variables:
   - NEXT_PUBLIC_API_BASE_URL = https://your-backend.onrender.com
   - NEXT_PUBLIC_SUPABASE_URL = https://YOUR_PROJECT.supabase.co
   - NEXT_PUBLIC_SUPABASE_ANON_KEY = your anon key
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = your Stripe publishable key
3. Deploy on the Hobby tier.

## Backend (Render)

1. Go to https://render.com and create a new "Web Service" from the `backend/` folder.
2. Use Node environment, `npm install && npm run build && npm start`.
3. Set environment variables from `backend/.env.example`.
4. Ensure `PORT` matches Render's assigned port (it uses the env Port by default).
5. Get the service URL (e.g. https://audiobook-backend.onrender.com) and plug into Vercel as NEXT_PUBLIC_API_BASE_URL.

## Supabase

1. Create a new project at https://supabase.com.
2. Run the SQL in `supabase/schema.sql` in the SQL editor.
3. Copy:
   - Project URL -> SUPABASE_URL (backend) & NEXT_PUBLIC_SUPABASE_URL (frontend)
   - anon key -> NEXT_PUBLIC_SUPABASE_ANON_KEY
   - service role key -> SUPABASE_SERVICE_ROLE_KEY (backend only)

## Stripe

1. Create a Stripe account and a "Pro" recurring price.
2. Copy:
   - Publishable key -> NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - Secret key -> STRIPE_SECRET_KEY (backend)
   - Price ID -> STRIPE_PRO_PRICE_ID (backend)
3. Create a webhook endpoint pointing to:
   - https://your-backend.onrender.com/webhook/stripe
   and select "checkout.session.completed" event.
4. Copy webhook signing secret -> STRIPE_WEBHOOK_SECRET (backend).

Once all is wired, you have a zero-monthly-cost commercial SaaS until usage scales.
