# Technoread blog database

The first blog page is intentionally usable without external credentials.

For persistent blog content, use a free Supabase PostgreSQL project:

1. Create a Supabase project.
2. Open SQL Editor and run schema.sql.
3. Add these Vite environment variables to the deployment:
   VITE_SUPABASE_URL
   VITE_SUPABASE_ANON_KEY
4. The next implementation step is to replace the static article source with the Supabase REST/API layer and add an authenticated admin editor.

Never commit a Supabase service-role key.
