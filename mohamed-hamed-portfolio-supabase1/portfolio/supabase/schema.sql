-- Run this once in the Supabase SQL Editor to create the "projects" table
-- that the portfolio website reads from.

create table if not exists public.projects (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  title          text not null,
  description    text,
  image_url      text,
  technologies   text[] default '{}',
  github_url     text,
  demo_url       text,
  featured       boolean not null default false,
  category       text
);

-- Row Level Security -----------------------------------------------------
-- The website uses the public "anon" (publishable) key, so RLS must allow
-- that role to SELECT rows. Without this policy every query will return
-- an empty array (or a permission error), even if the table has data.

alter table public.projects enable row level security;

create policy "Public read access on projects"
  on public.projects
  for select
  to anon
  using (true);

-- Example insert -----------------------------------------------------------
-- insert into public.projects
--   (title, description, image_url, technologies, github_url, demo_url, featured, category)
-- values
--   ('PREMIUM PERFUME',
--    'A modern luxury perfume e-commerce website featuring a premium shopping experience.',
--    'https://your-cdn.com/premium-perfume.jpg',
--    array['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
--    'https://github.com/mohamedhamedgamepower/PREMIUM_PRFUME',
--    'https://premium-perfume1.vercel.app/',
--    true,
--    'Web Development');
