-- ============================================================
-- الفيلسوف إسلام تربية — schema
-- One teacher only. Ahmed is the owner/super admin above him.
-- Run this in a NEW, empty Supabase project of its own.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- roles ----------
create type public.user_role as enum ('student', 'teacher', 'admin');
create type public.lesson_kind as enum ('video', 'pdf', 'quiz');
create type public.pay_status as enum ('pending', 'approved', 'rejected');
create type public.pay_method as enum ('vodafone_cash', 'instapay', 'wallet', 'manual');

-- ---------- profiles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'student',
  full_name text,
  phone text,
  grade text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- exactly one teacher account, enforced by a partial unique index
create unique index one_teacher on public.profiles ((role)) where role = 'teacher';

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone, grade)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone', new.raw_user_meta_data->>'grade');
  return new;
end; $$;

create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- catalogue ----------
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subject text not null,
  grade text not null,
  summary text,
  description text,
  cover_url text,
  price_egp integer not null check (price_egp >= 0),
  old_price_egp integer check (old_price_egp >= 0),
  is_published boolean not null default false,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  kind public.lesson_kind not null default 'video',
  position integer not null default 0,
  duration_seconds integer,
  video_url text,
  pdf_url text,
  is_free_preview boolean not null default false,
  created_at timestamptz not null default now()
);
create index lessons_course_idx on public.lessons (course_id, position);

-- ---------- enrolment and progress ----------
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  unique (user_id, course_id)
);

create table public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz,
  seconds_watched integer not null default 0,
  primary key (user_id, lesson_id)
);

-- ---------- wallet and payments ----------
create table public.wallets (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  balance_egp integer not null default 0 check (balance_egp >= 0),
  updated_at timestamptz not null default now()
);

create table public.wallet_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  delta_egp integer not null,
  reason text not null,
  ref_id uuid,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
create index wallet_entries_user_idx on public.wallet_entries (user_id, created_at desc);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  amount_egp integer not null check (amount_egp > 0),
  method public.pay_method not null,
  sender_number text,
  reference text,
  receipt_url text,
  status public.pay_status not null default 'pending',
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  note text,
  created_at timestamptz not null default now()
);
create index payments_status_idx on public.payments (status, created_at desc);

-- ---------- exams ----------
create table public.exams (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  duration_minutes integer,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  body text not null,
  choices jsonb not null,
  correct_index integer not null,
  explanation text,
  position integer not null default 0
);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null default '[]'::jsonb,
  score integer,
  started_at timestamptz not null default now(),
  submitted_at timestamptz
);

-- ---------- reviews (only real ones; the public rating reads from here) ----------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now(),
  unique (course_id, user_id)
);

create or replace view public.course_ratings as
select course_id, round(avg(rating)::numeric, 1) as rating, count(*) as rating_count
from public.reviews where is_approved group by course_id;

-- ---------- RLS ----------
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.wallets enable row level security;
alter table public.wallet_entries enable row level security;
alter table public.payments enable row level security;
alter table public.exams enable row level security;
alter table public.questions enable row level security;
alter table public.attempts enable row level security;
alter table public.reviews enable row level security;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('teacher','admin'));
$$;

-- profiles: own row, staff sees all
create policy profiles_self_read on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy profiles_self_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

-- published catalogue is public, staff manages everything
create policy courses_public_read on public.courses for select using (is_published or public.is_staff());
create policy courses_staff_write on public.courses for all using (public.is_staff()) with check (public.is_staff());

create policy lessons_read on public.lessons for select using (
  is_free_preview or public.is_staff() or exists (
    select 1 from public.enrollments e where e.course_id = lessons.course_id and e.user_id = auth.uid()
  )
);
create policy lessons_staff_write on public.lessons for all using (public.is_staff()) with check (public.is_staff());

create policy enroll_self_read on public.enrollments for select using (user_id = auth.uid() or public.is_staff());
create policy enroll_staff_write on public.enrollments for all using (public.is_staff()) with check (public.is_staff());

create policy progress_self on public.lesson_progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy progress_staff_read on public.lesson_progress for select using (public.is_staff());

create policy wallet_self_read on public.wallets for select using (user_id = auth.uid() or public.is_staff());
create policy wallet_staff_write on public.wallets for all using (public.is_staff()) with check (public.is_staff());

create policy entries_self_read on public.wallet_entries for select using (user_id = auth.uid() or public.is_staff());
create policy entries_staff_write on public.wallet_entries for insert with check (public.is_staff());

create policy payments_self_read on public.payments for select using (user_id = auth.uid() or public.is_staff());
create policy payments_self_insert on public.payments for insert with check (user_id = auth.uid() and status = 'pending');
create policy payments_staff_write on public.payments for update using (public.is_staff()) with check (public.is_staff());

create policy exams_read on public.exams for select using (is_published or public.is_staff());
create policy exams_staff_write on public.exams for all using (public.is_staff()) with check (public.is_staff());

create policy questions_read on public.questions for select using (
  public.is_staff() or exists (
    select 1 from public.exams x
    join public.enrollments e on e.course_id = x.course_id
    where x.id = questions.exam_id and x.is_published and e.user_id = auth.uid()
  )
);
create policy questions_staff_write on public.questions for all using (public.is_staff()) with check (public.is_staff());

create policy attempts_self on public.attempts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy attempts_staff_read on public.attempts for select using (public.is_staff());

create policy reviews_public_read on public.reviews for select using (is_approved or user_id = auth.uid() or public.is_staff());
create policy reviews_self_write on public.reviews for insert with check (
  user_id = auth.uid() and exists (select 1 from public.enrollments e where e.course_id = reviews.course_id and e.user_id = auth.uid())
);
create policy reviews_staff_moderate on public.reviews for update using (public.is_staff()) with check (public.is_staff());
