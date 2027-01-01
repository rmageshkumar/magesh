# Technoread blog database

The Technoread blog uses Supabase PostgreSQL as its published content source.

## Setup

1. Create a Supabase project.
2. Open SQL Editor in Supabase.
3. Run schema.sql.
4. Run seed.sql to publish the first AEM EDS tutorial.
5. Configure these Vite build-time environment variables:

    VITE_SUPABASE_URL=https://<project-ref>.supabase.co
    VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>

The publishable key is safe to expose in a browser application when Row Level Security is configured correctly. Never commit a service-role key, secret key, database password, or JWT secret.

## Deployment

Because Technoread is a Vite application, these variables must be available when the Vite production build runs. Adding them only after the static files have already been built will not change the browser bundle.

For local development, copy .env.example to .env.local and fill in the values.

For production, configure the same variables in the hosting provider or CI/CD build environment.

## Security

The frontend only performs public reads of rows where published = true. The schema intentionally does not grant anonymous users insert, update or delete access.

Future editorial/admin functionality should use Supabase Auth and appropriate RLS policies, or a server-side trusted environment. Do not put a service-role/secret key in the React application.
