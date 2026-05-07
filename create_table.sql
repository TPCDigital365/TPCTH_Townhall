-- Create the table for TPC Townhall questions
CREATE TABLE IF NOT EXISTS tpc_townhall_questions (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE tpc_townhall_questions ENABLE ROW LEVEL SECURITY;

-- Create policies for anonymous access (since you're using anon key)
CREATE POLICY "Allow anonymous select" ON tpc_townhall_questions FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert" ON tpc_townhall_questions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update" ON tpc_townhall_questions FOR UPDATE USING (true);

-- Optional: Create an index for better performance
CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_status ON tpc_townhall_questions(status);
CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_created_at ON tpc_townhall_questions(created_at);