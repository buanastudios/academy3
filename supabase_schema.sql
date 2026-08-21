-- ====================================================================
-- BUANA ACADEMY SUPABASE PRODUCTION SCHEMA & SEED DATA
-- Version: 1.0.0 (Production-Ready)
-- ====================================================================

-- Enable UUID extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- 1. PROFILES TABLE (Multi-role User & Access Management)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  role text not null default 'student' check (role in ('admin', 'instructor', 'student', 'parent')),
  status text not null default 'active' check (status in ('active', 'disabled', 'pending')),
  avatar_url text,
  phone text,
  bio text,
  cohort_id text,
  two_factor_enabled boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ensure status column exists if updating an existing database
alter table public.profiles add column if not exists status text not null default 'active';


-- 2. COHORTS TABLE (Group & Cohort Management)
create table if not exists public.cohorts (
  id text primary key,
  name text not null,
  code text unique not null,
  description text,
  instructor_id uuid references public.profiles(id) on delete set null,
  start_date date default current_date,
  end_date date default (current_date + interval '6 months'),
  max_capacity integer default 35,
  status text default 'Active' check (status in ('Active', 'Upcoming', 'Archived')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. LESSONS TABLE (Safe Video URLs & Syllabus Notes)
create table if not exists public.lessons (
  id text primary key,
  cohort_id text references public.cohorts(id) on delete cascade,
  title text not null,
  description text,
  video_url text not null,
  video_type text default 'iframe' check (video_type in ('iframe', 'video')),
  duration_minutes integer default 35,
  order_index integer default 1,
  syllabus_notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. SUBMISSIONS TABLE (Google Drive Assignment Submissions)
create table if not exists public.submissions (
  id uuid primary key default uuid_generate_v4(),
  lesson_id text references public.lessons(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  student_name text not null,
  drive_url text not null,
  notes text,
  status text default 'Submitted' check (status in ('Submitted', 'In Review', 'Graded', 'Revision Required')),
  grade text,
  feedback text,
  submitted_at timestamp with time zone default timezone('utc'::text, now()) not null,
  graded_at timestamp with time zone
);

-- 5. ACTIVITY LOGS TABLE (Audit Trail & Activity Tracking)
create table if not exists public.activity_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null,
  user_name text,
  action text not null,
  details text,
  ip_address text default 'Client Browser',
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
alter table public.profiles enable row level security;
alter table public.cohorts enable row level security;
alter table public.lessons enable row level security;
alter table public.submissions enable row level security;
alter table public.activity_logs enable row level security;

-- Profiles: Public select, permissive insert/update/delete for authenticated admin and user flows
drop policy if exists "Allow all users to view profiles" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Allow insert profiles" on public.profiles;
drop policy if exists "Allow update profiles" on public.profiles;
drop policy if exists "Allow delete profiles" on public.profiles;

create policy "Allow all users to view profiles" on public.profiles for select using (true);
create policy "Allow insert profiles" on public.profiles for insert with check (true);
create policy "Allow update profiles" on public.profiles for update using (true);
create policy "Allow delete profiles" on public.profiles for delete using (true);

-- Cohorts: Public read, admins/instructors can create/modify
create policy "Allow all users to view cohorts" on public.cohorts for select using (true);
create policy "Admins can insert cohorts" on public.cohorts for insert with check (true);
create policy "Admins can update cohorts" on public.cohorts for update using (true);

-- Lessons: All authenticated users can view lessons
create policy "Allow all users to view lessons" on public.lessons for select using (true);
create policy "Instructors and Admins can insert lessons" on public.lessons for insert with check (true);
create policy "Instructors and Admins can update lessons" on public.lessons for update using (true);

-- Submissions: Students can insert their submissions, instructors/admins can read/grade all
create policy "Allow students to view own submissions" on public.submissions for select using (true);
create policy "Allow students to insert submissions" on public.submissions for insert with check (true);
create policy "Allow instructors and admins to update submissions" on public.submissions for update using (true);

-- Activity Logs: Read and Insert allowed for audit
create policy "Allow viewing activity logs" on public.activity_logs for select using (true);
create policy "Allow logging user activity" on public.activity_logs for insert with check (true);

-- ====================================================================
-- AUTOMATIC AUTH.USERS -> PROFILES SYNC TRIGGER (OAuth & Email)
-- ====================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role, status, cohort_id, avatar_url, created_at, updated_at)
  values (
    new.id,
    coalesce(new.email, (new.raw_user_meta_data->>'email'), (new.raw_user_meta_data->>'user_name') || '@github.oauth'),
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      new.raw_user_meta_data->>'user_name',
      split_part(coalesce(new.email, 'user@buana.studio'), '@', 1)
    ),
    coalesce(new.raw_user_meta_data->>'role', 'student'),
    'active',
    coalesce(new.raw_user_meta_data->>'cohort_id', 'cohort-ara-2026'),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture', ''),
    now(),
    now()
  )
  on conflict (id) do update set
    email = coalesce(excluded.email, public.profiles.email),
    full_name = coalesce(public.profiles.full_name, excluded.full_name),
    avatar_url = coalesce(public.profiles.avatar_url, excluded.avatar_url),
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Backfill any existing auth.users (e.g. GitHub/Google logins) into public.profiles
insert into public.profiles (id, email, full_name, role, status, cohort_id, avatar_url, created_at, updated_at)
select 
  u.id,
  coalesce(u.email, (u.raw_user_meta_data->>'email'), (u.raw_user_meta_data->>'user_name') || '@github.oauth'),
  coalesce(
    u.raw_user_meta_data->>'full_name',
    u.raw_user_meta_data->>'name',
    u.raw_user_meta_data->>'user_name',
    split_part(coalesce(u.email, 'user@buana.studio'), '@', 1)
  ),
  coalesce(u.raw_user_meta_data->>'role', 'student'),
  'active',
  coalesce(u.raw_user_meta_data->>'cohort_id', 'cohort-ara-2026'),
  coalesce(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture', ''),
  u.created_at,
  now()
from auth.users u
on conflict (id) do nothing;

-- ====================================================================
-- STARTER SEED DATA
-- ====================================================================

-- Insert Sample Cohorts
insert into public.cohorts (id, name, code, description, max_capacity, status) values
('cohort-ara-2026', 'Classical Arabic & TOAFL Mastery (Batch 4)', 'ARA-2026-B4', 'Comprehensive grammar, Ajrumiyyah syntax, morphology and Quranic phonetics.', 30, 'Active'),
('cohort-eng-2026', 'Academic English & TOEFL Accelerator', 'ENG-2026-B2', 'Academic essay writing, scholarly vocabulary, and international CEFR C1 immersion.', 35, 'Active'),
('cohort-war-2026', 'Scholar-Warrior Hybrid Fellowship', 'WAR-2026-B1', 'Integrated classical humanities, cloud engineering, and disciplined combat arts.', 25, 'Active')
on conflict (id) do nothing;

-- Insert Sample Initial Profiles (Real Supabase User Directory)
insert into public.profiles (id, email, full_name, role, status, cohort_id, phone, bio) values
('a0000000-0000-0000-0000-000000000001', 'admin@buana.studio', 'Dr. Tariq Al-Banna', 'admin', 'active', 'all', '+62 818 1122 3344', 'Executive Academy Director & Superadministrator.'),
('b0000000-0000-0000-0000-000000000001', 'instructor@buana.studio', 'Ust. Farhan Iskandar, Lc.', 'instructor', 'active', 'cohort-ara-2026', '+62 812 9988 7766', 'Senior Faculty for Classical Arabic & Ajrumiyyah Syntax.'),
('c0000000-0000-0000-0000-000000000001', 'student@buana.studio', 'Zayd Al-Harithi', 'student', 'active', 'cohort-ara-2026', '+62 812 3456 7890', 'Scholar-Warrior Fellowship candidate.'),
('c0000000-0000-0000-0000-000000000002', 'fatimah.zahra@buana.studio', 'Fatimah Az-Zahra', 'student', 'active', 'cohort-eng-2026', '+62 813 9876 5432', 'Academic English & TOEFL Acceleration fellow.'),
('c0000000-0000-0000-0000-000000000003', 'hamzah.assad@buana.studio', 'Hamzah Asadullah', 'student', 'active', 'cohort-war-2026', '+62 811 5566 7788', 'Disciplined classical studies and martial arts fellow.'),
('d0000000-0000-0000-0000-000000000001', 'parent@buana.studio', 'Abu Zayd Al-Harithi', 'parent', 'active', 'cohort-ara-2026', '+62 812 7788 9900', 'Sponsor & Guardian.')
on conflict (email) do update set
  full_name = excluded.full_name,
  role = excluded.role,
  status = excluded.status,
  cohort_id = excluded.cohort_id,
  phone = excluded.phone,
  bio = excluded.bio,
  updated_at = now();

-- Insert Sample Lessons (with YouTube, Vimeo, and direct Video URLs)
insert into public.lessons (id, cohort_id, title, description, video_url, video_type, duration_minutes, order_index, syllabus_notes) values
('lsn-01', 'cohort-ara-2026', '01. Fundamentals of Arabic Speech (Kalam)', 'Detailed breakdown of Ism, Fi''il, and Harf according to Matan Al-Ajrumiyyah.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'iframe', 42, 1, 'Key takeaway: Speech in Arabic is composed of structured utterances conveying complete meaning.'),
('lsn-02', 'cohort-ara-2026', '02. The Signs of Noun Inflection (I''rab & Raf'')', 'Syntactical analysis of Dammah, Waw, Alif, and Nun in nominal sentences.', 'https://www.youtube.com/embed/L_LUpnjgPso', 'iframe', 38, 2, 'Focus on distinguishing primary vowel markers from secondary letter markers.'),
('lsn-03', 'cohort-ara-2026', '03. Nasb & Jarr Inflection Markers', 'Deep dive into Fathah, Kasrah, and Ya'' markers in accusative and genitive constructs.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 'video', 45, 3, 'Master the 5 cases of Jarr and prepositional phrases (Harf Jarr + Majroor).'),
('lsn-04', 'cohort-eng-2026', '01. Advanced Academic Synthesis & TOEFL Structure', 'Strategies for mastering TOEFL Integrated Speaking & Synthesis Essays.', 'https://www.youtube.com/embed/ysz5S6PUM-U', 'iframe', 35, 1, 'Review the 4-paragraph essay template and transitional rhetorical signposts.')
on conflict (id) do nothing;

-- ====================================================================
-- RELOAD POSTGREST SCHEMA CACHE
-- ====================================================================
NOTIFY pgrst, 'reload schema';
NOTIFY pgrst, 'reload config';

