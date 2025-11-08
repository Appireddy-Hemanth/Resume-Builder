/*
  # Fix RLS Performance Issues and Remove Unused Index

  1. Security Improvements
    - Replace auth.uid() calls with (select auth.uid()) in RLS policies for better query performance
    - This ensures the auth function is called once per query, not once per row
    - Applies to all four RLS policies: SELECT, INSERT, UPDATE, DELETE

  2. Index Cleanup
    - Remove unused idx_resumes_created_at index
    - Keep idx_resumes_user_id and idx_resumes_updated_at for active queries

  3. Notes
    - These changes maintain the same security guarantees while improving performance
    - The (select auth.uid()) pattern is recommended by Supabase for production RLS policies
*/

DROP POLICY IF EXISTS "Users can view own resumes" ON resumes;
DROP POLICY IF EXISTS "Users can insert own resumes" ON resumes;
DROP POLICY IF EXISTS "Users can update own resumes" ON resumes;
DROP POLICY IF EXISTS "Users can delete own resumes" ON resumes;

CREATE POLICY "Users can view own resumes"
  ON resumes FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Users can insert own resumes"
  ON resumes FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update own resumes"
  ON resumes FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete own resumes"
  ON resumes FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

DROP INDEX IF EXISTS idx_resumes_created_at;