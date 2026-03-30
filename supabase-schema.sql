-- Run this in your Supabase SQL Editor to set up the database

-- Posts table (user-uploaded drawings)
create table posts (
  id uuid default gen_random_uuid() primary key,
  author_name text not null,
  caption text default '',
  bird_type text default '',
  image_url text not null,
  created_at timestamptz default now()
);

-- Comments table
create table comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references posts(id) on delete cascade not null,
  author_name text not null,
  content text not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table posts enable row level security;
alter table comments enable row level security;

-- Allow anyone to read posts and comments
create policy "Anyone can read posts" on posts for select using (true);
create policy "Anyone can read comments" on comments for select using (true);

-- Allow anyone to insert (anonymous posting)
create policy "Anyone can create posts" on posts for insert with check (true);
create policy "Anyone can create comments" on comments for insert with check (true);

-- Create a storage bucket for drawings
-- (Do this in Supabase Dashboard > Storage > New Bucket)
-- Bucket name: "drawings"
-- Public bucket: Yes
