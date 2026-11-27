-- Spaced review ("Bank kesalahan"): questions a learner got wrong come back
-- after 1, 3, 7 and 14 days until they are answered correctly four times in a row.
create table if not exists public.user_review_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  box smallint not null default 0 check (box between 0 and 4),
  due_at timestamptz not null default now(),
  last_correct boolean,
  lapses integer not null default 0 check (lapses >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists user_review_items_user_due_idx
  on public.user_review_items (user_id, due_at);

alter table public.user_review_items enable row level security;

create policy "Users can read their own review items"
  on public.user_review_items for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can add their own review items"
  on public.user_review_items for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own review items"
  on public.user_review_items for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can remove their own review items"
  on public.user_review_items for delete
  to authenticated
  using (auth.uid() = user_id);
