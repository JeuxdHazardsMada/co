AVIATOR PREDICTOR PRO — STEP 6 PATCH

Files: client/src/App.jsx, client/src/step6.css, database/auth-step6.sql

Install: merge these files into the existing project; configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY; run database/auth-step6.sql in Supabase SQL Editor; deploy frontend.

Admin security: UI checks user.app_metadata.role === 'admin'. Do not set this in user_metadata or from the browser. Set app_metadata.role only from a trusted server/Admin API with the service-role key. Never expose the service-role key in VITE_* variables. Privileged operations still require server-side authorization/RLS.
