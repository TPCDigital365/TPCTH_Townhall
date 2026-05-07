# TPC Townhall Supabase Setup Instructions

## Problem
The `tpc_townhall_questions` table doesn't exist in your Supabase database, which is why employee submissions aren't showing up in the admin panel.

## Solution
You need to create the table in your Supabase dashboard.

## Steps:

1. **Go to your Supabase dashboard:**
   https://supabase.com/dashboard/project/fvqrfficxecxpngrqxru

2. **Click on "SQL Editor" in the left sidebar**

3. **Click "New Query"**

4. **Copy and paste this SQL:**

```sql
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
```

5. **Click "Run"**

6. **You should see "Success" message**

## After creating the table:
- Employee submissions will be stored in Supabase
- Real-time updates will work across all URLs
- Questions will appear in the admin panel instantly

## Test it:
1. Go to: https://tpcth-townhall.vercel.app/employee
2. Submit a question
3. Go to: https://tpcth-townhall.vercel.app/admin
4. Enter PIN: 2024
5. You should see the question appear immediately!

## Troubleshooting:
If you still have issues, check the browser console for any error messages.