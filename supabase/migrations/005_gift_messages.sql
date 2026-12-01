-- Word Cup migration 005: longer gift messages, and a choice to keep them out of the newspaper.
-- Run once in the Supabase SQL Editor. Safe to re-run.

-- Messages can now be up to 200 characters (was 60).
alter table gifts drop constraint if exists gifts_speech_check;
alter table gifts add constraint gifts_speech_check check (speech is null or char_length(speech) between 1 and 200);

-- Whether the message is printed in the Monday Newspaper. Older gifts were always printed.
alter table gifts add column if not exists in_paper boolean not null default true;
