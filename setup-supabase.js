const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://fvqrfficxecxpngrqxru.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2cXJmZmljeGVjeHBuZ3JxeHJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1ODcyNTksImV4cCI6MjA5MjE2MzI1OX0.aSjKunieChl1P0p7aAYQ_LopFbdN2ZdndCJsQ7oDuuw';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createTable() {
  try {
    console.log('Creating tpc_townhall_questions table...');

    // First, let's try to create the table using RPC if available
    // If not, we'll provide instructions

    // Check if we can access the database
    const { data, error } = await supabase
      .from('tpc_townhall_questions')
      .select('*')
      .limit(1);

    if (error && error.message.includes('relation') && error.message.includes('does not exist')) {
      console.log('Table does not exist. Please run this SQL in your Supabase SQL Editor:');
      console.log(`
-- Create the table for TPC Townhall questions
CREATE TABLE IF NOT EXISTS tpc_townhall_questions (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE tpc_townhall_questions ENABLE ROW LEVEL SECURITY;

-- Create policies for anonymous access
CREATE POLICY "Allow anonymous select" ON tpc_townhall_questions FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert" ON tpc_townhall_questions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update" ON tpc_townhall_questions FOR UPDATE USING (true);

-- Optional: Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_status ON tpc_townhall_questions(status);
CREATE INDEX IF NOT EXISTS idx_tpc_townhall_questions_created_at ON tpc_townhall_questions(created_at);
      `);
    } else if (error) {
      console.error('Error checking table:', error);
    } else {
      console.log('Table already exists!');
    }

  } catch (err) {
    console.error('Error:', err);
  }
}

createTable();