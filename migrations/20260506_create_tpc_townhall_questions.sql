-- Migration: create_tpc_townhall_questions
-- Run this SQL in the Supabase SQL Editor to create the table and policies.

CREATE TABLE IF NOT EXISTS public.tpc_townhall_questions (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

ALTER TABLE public.tpc_townhall_questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS "Allow anonymous select" 
  ON public.tpc_townhall_questions
  FOR SELECT
  USING (true);

CREATE POLICY IF NOT EXISTS "Allow anonymous insert"
  ON public.tpc_townhall_questions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Allow anonymous update"
  ON public.tpc_townhall_questions
  FOR UPDATE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_status
  ON public.tpc_townhall_questions(status);

CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_created_at
  ON public.tpc_townhall_questions(created_at);
