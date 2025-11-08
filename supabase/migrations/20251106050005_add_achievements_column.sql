/*
  # Add achievements column to resumes table

  1. Changes
    - Add `achievements` column (jsonb array) to store achievements/awards
    - Set default value to empty array

  2. Notes
    - No RLS changes needed as existing policies cover all columns
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'achievements'
  ) THEN
    ALTER TABLE resumes ADD COLUMN achievements jsonb DEFAULT '[]'::jsonb;
  END IF;
END $$;