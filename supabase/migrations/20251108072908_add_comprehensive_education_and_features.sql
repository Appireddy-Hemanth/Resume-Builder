/*
  # Add Comprehensive Education History and Advanced Features

  1. Updates to resumes table
    - Add `languages` (jsonb array) - Languages and proficiency levels
    - Add `certifications` (jsonb array) - Professional certifications
    - Add `volunteer_work` (jsonb array) - Volunteer experience
    - Add `social_links` (jsonb) - LinkedIn, portfolio, GitHub, etc.
    - Add `view_count` (integer) - Track public resume views
    - Add `last_viewed_at` (timestamptz) - Last view timestamp

  2. New Tables
    - `resume_views` - Track individual resume view analytics
      - `id` (uuid, primary key)
      - `resume_id` (uuid, references resumes)
      - `viewed_at` (timestamptz)
      - `view_source` (text) - direct, shared_link, search, etc.

    - `education_history` - Detailed multilevel education
      - `id` (uuid, primary key)
      - `resume_id` (uuid, references resumes)
      - `level` (text) - primary, intermediate, secondary, bachelors, masters, phd
      - `institution` (text)
      - `board_or_university` (text)
      - `stream_or_field` (text)
      - `grade_or_cgpa` (text)
      - `start_year` (integer)
      - `end_year` (integer)
      - `description` (text)

    - `college_projects` - Detailed project information for college
      - `id` (uuid, primary key)
      - `resume_id` (uuid, references resumes)
      - `title` (text)
      - `description` (text)
      - `duration` (text)
      - `team_size` (integer)
      - `technologies` (text)
      - `role` (text) - lead, contributor, solo
      - `outcomes` (jsonb) - array of project outcomes/achievements
      - `github_link` (text)
      - `demo_link` (text)
      - `is_featured` (boolean)

  3. Security
    - Enable RLS on all new tables
    - Add policies for user data access
    - Public read access for shared resumes

  4. Indexes
    - Index on resume_id for foreign key lookups
    - Index on level for education searches
    - Index on view_count and last_viewed_at for analytics
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'languages'
  ) THEN
    ALTER TABLE resumes ADD COLUMN languages jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'certifications'
  ) THEN
    ALTER TABLE resumes ADD COLUMN certifications jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'volunteer_work'
  ) THEN
    ALTER TABLE resumes ADD COLUMN volunteer_work jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'social_links'
  ) THEN
    ALTER TABLE resumes ADD COLUMN social_links jsonb DEFAULT '{}'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'view_count'
  ) THEN
    ALTER TABLE resumes ADD COLUMN view_count integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'last_viewed_at'
  ) THEN
    ALTER TABLE resumes ADD COLUMN last_viewed_at timestamptz;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS resume_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE NOT NULL,
  viewed_at timestamptz DEFAULT now(),
  view_source text DEFAULT 'direct'
);

ALTER TABLE resume_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view public resume analytics"
  ON resume_views FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM resume_shares
      WHERE resume_shares.resume_id = resume_views.resume_id
      AND resume_shares.is_public = true
    )
  );

CREATE POLICY "Users can create views for shared resumes"
  ON resume_views FOR INSERT
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS education_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE NOT NULL,
  level text NOT NULL,
  institution text NOT NULL,
  board_or_university text,
  stream_or_field text,
  grade_or_cgpa text,
  start_year integer,
  end_year integer,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE education_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own education history"
  ON education_history FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = education_history.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can manage own education history"
  ON education_history FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = education_history.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can update own education history"
  ON education_history FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = education_history.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = education_history.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can delete own education history"
  ON education_history FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = education_history.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE TABLE IF NOT EXISTS college_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  duration text,
  team_size integer,
  technologies text,
  role text,
  outcomes jsonb DEFAULT '[]'::jsonb,
  github_link text,
  demo_link text,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE college_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own college projects"
  ON college_projects FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = college_projects.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can manage own college projects"
  ON college_projects FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = college_projects.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can update own college projects"
  ON college_projects FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = college_projects.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = college_projects.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Users can delete own college projects"
  ON college_projects FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM resumes
      WHERE resumes.id = college_projects.resume_id
      AND resumes.user_id = (select auth.uid())
    )
  );

CREATE INDEX IF NOT EXISTS idx_resume_views_resume_id ON resume_views(resume_id);
CREATE INDEX IF NOT EXISTS idx_resume_views_viewed_at ON resume_views(viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_education_history_resume_id ON education_history(resume_id);
CREATE INDEX IF NOT EXISTS idx_education_history_level ON education_history(level);
CREATE INDEX IF NOT EXISTS idx_college_projects_resume_id ON college_projects(resume_id);
CREATE INDEX IF NOT EXISTS idx_college_projects_is_featured ON college_projects(is_featured);
