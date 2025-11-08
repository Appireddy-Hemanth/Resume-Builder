/*
  # Add Advanced Features Support

  1. New Tables
    - `resume_colors` - Store custom color themes for resumes
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `resume_id` (uuid, references resumes)
      - `primary_color` (text) - Main color hex code
      - `secondary_color` (text) - Secondary color hex code
      - `accent_color` (text) - Accent color hex code
      - `created_at` (timestamptz)

    - `resume_shares` - Public sharing links for resumes
      - `id` (uuid, primary key)
      - `resume_id` (uuid, references resumes)
      - `share_token` (text, unique) - Unique public token
      - `is_public` (boolean) - Whether the resume is public
      - `created_at` (timestamptz)

  2. Updates to resumes table
    - Add `section_order` (jsonb) - Track custom section ordering
    - Add `color_theme_id` (uuid) - Link to color theme
    - Add `is_shared` (boolean) - Whether resume is publicly shared

  3. Security
    - Enable RLS on new tables
    - Add appropriate policies for access control
    - Ensure users can only access their own data

  4. Indexes
    - Index on user_id for faster lookups
    - Index on share_token for public access
    - Index on resume_id for color and share queries
*/

-- Create resume_colors table
CREATE TABLE IF NOT EXISTS resume_colors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE NOT NULL,
  primary_color text DEFAULT '#1e40af',
  secondary_color text DEFAULT '#64748b',
  accent_color text DEFAULT '#0ea5e9',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE resume_colors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own resume colors"
  ON resume_colors FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Users can create resume colors"
  ON resume_colors FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update own resume colors"
  ON resume_colors FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete own resume colors"
  ON resume_colors FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

-- Create resume_shares table
CREATE TABLE IF NOT EXISTS resume_shares (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  share_token text UNIQUE NOT NULL,
  is_public boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE resume_shares ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own share settings"
  ON resume_shares FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Users can create share links"
  ON resume_shares FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update own share settings"
  ON resume_shares FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete own share settings"
  ON resume_shares FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Anyone can view public resumes"
  ON resume_shares FOR SELECT
  USING (is_public = true);

-- Add columns to resumes table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'section_order'
  ) THEN
    ALTER TABLE resumes ADD COLUMN section_order jsonb DEFAULT '["personal", "experience", "education", "projects", "skills", "achievements"]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'color_theme_id'
  ) THEN
    ALTER TABLE resumes ADD COLUMN color_theme_id uuid REFERENCES resume_colors(id) ON DELETE SET NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'is_shared'
  ) THEN
    ALTER TABLE resumes ADD COLUMN is_shared boolean DEFAULT false;
  END IF;
END $$;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_resume_colors_user_id ON resume_colors(user_id);
CREATE INDEX IF NOT EXISTS idx_resume_colors_resume_id ON resume_colors(resume_id);
CREATE INDEX IF NOT EXISTS idx_resume_shares_user_id ON resume_shares(user_id);
CREATE INDEX IF NOT EXISTS idx_resume_shares_share_token ON resume_shares(share_token);
CREATE INDEX IF NOT EXISTS idx_resume_shares_resume_id ON resume_shares(resume_id);
CREATE INDEX IF NOT EXISTS idx_resumes_is_shared ON resumes(is_shared);
