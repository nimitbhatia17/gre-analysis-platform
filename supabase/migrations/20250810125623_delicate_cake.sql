/*
  # Create GRE Questions Table

  1. New Tables
    - `gre_questions`
      - `id` (uuid, primary key)
      - `question_text` (text, required)
      - `subject` (text, Verbal or Non-Verbal)
      - `topic` (text, specific topic within subject)
      - `solution` (text, detailed solution)
      - `user_mistake` (text, optional, common mistakes)
      - `difficulty` (text, Easy/Medium/Hard)
      - `user_id` (uuid, optional for future user management)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `gre_questions` table
    - Add policy for public access (for MVP, can be restricted later)
*/

CREATE TABLE IF NOT EXISTS gre_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text text NOT NULL,
  subject text NOT NULL CHECK (subject IN ('Verbal', 'Non-Verbal')),
  topic text NOT NULL,
  solution text NOT NULL,
  user_mistake text,
  difficulty text NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  user_id uuid,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gre_questions ENABLE ROW LEVEL SECURITY;

-- For MVP, allow public access. In production, restrict to authenticated users
CREATE POLICY "Allow public access to GRE questions"
  ON gre_questions
  FOR ALL
  TO public
  USING (true);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_gre_questions_created_at ON gre_questions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_gre_questions_subject ON gre_questions(subject);
CREATE INDEX IF NOT EXISTS idx_gre_questions_difficulty ON gre_questions(difficulty);