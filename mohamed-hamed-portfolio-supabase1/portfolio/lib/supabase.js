import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Supabase client (reusable across the whole app)
// ---------------------------------------------------------------------------
// Fill these in your .env.local file (see .env.local.example):
//
//   NEXT_PUBLIC_SUPABASE_URL=your-project-url
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-key
//
// Both must be prefixed with NEXT_PUBLIC_ so Next.js exposes them to the
// browser (this project fetches data client-side). Restart `npm run dev`
// after adding/changing them.
// ---------------------------------------------------------------------------

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Don't throw at import time (would crash the whole app during build) —
  // just warn loudly so it's obvious in the console/dev server logs.
  // eslint-disable-next-line no-console
  console.warn(
    "[supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. " +
      "Add them to a .env.local file at the project root, then restart the dev server."
  );
}

export const supabase = createClient(supabaseUrl ?? "", supabaseAnonKey ?? "");
