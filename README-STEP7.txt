AVIATOR PREDICTOR PRO — STEP 7 PATCH

This patch includes Step 6 authentication integration and Step 7 membership UI.
Files:
- client/src/App.jsx (Supabase auth, session, Free/Premium membership screen)
- client/src/step6.css (authentication + membership styles)
- database/membership-step7.sql (membership table, RLS, default Free rows)

Apply the files over the matching paths in the project. Keep client/src/lib/supabase.js from the project.
Run database/membership-step7.sql in Supabase SQL Editor.
Ensure client/.env.local has VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.

Important: no payment gateway or automatic paid activation is implemented. Premium activation/expiry must be performed by a trusted server/admin process. The client cannot update membership rows because no write policy is provided. The Premium request opens an email draft; replace support@aviatorpredictorpro.example in App.jsx with your verified support email before release.
