-- Add parent_id and title columns to notes table
-- Using the notes table as a parent table
alter table notes
  add column parent_id uuid,
  add column title text;

