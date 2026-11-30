alter table public.programs
  add column if not exists homepage_image jsonb;

create table if not exists public.program_cohorts (
  program_id bigint not null references public.programs (id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) > 0),
  year integer not null check (year between 2000 and 2100),
  summary text not null,
  published boolean not null default false,
  display_order integer not null default 0,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  primary key (program_id, slug)
);

revoke all on public.program_cohorts from public, anon, authenticated;
grant select on public.program_cohorts to anon, authenticated;
grant insert, update on public.program_cohorts to authenticated;
grant all on public.program_cohorts to service_role;
alter table public.program_cohorts enable row level security;

create policy "Read published programme cohorts" on public.program_cohorts
  for select to anon, authenticated using (
    published and exists (
      select 1 from public.programs p where p.id = program_id and p.published
    )
  );

create policy "Admins read cohort drafts" on public.program_cohorts
  for select to authenticated using ((select public.is_admin()));
create policy "Admins add cohorts" on public.program_cohorts
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit cohorts" on public.program_cohorts
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
