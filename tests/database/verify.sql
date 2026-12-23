-- Only run via tests/database/run.sh on a fresh disposable cluster.
begin;
set local plpgsql.check_asserts = on;
insert into auth.users(id,email) values
  ('00000000-0000-4000-a000-000000000001','first@example.invalid'),
  ('00000000-0000-4000-a000-000000000002','second@example.invalid');
do $$ begin
  assert (select count(*) from public.profiles) = 2, 'Profile trigger';
  assert not exists(select 1 from pg_tables where schemaname='public' and not rowsecurity);
  assert (select not public and file_size_limit=10485760 from storage.buckets where id='documents');
end $$;
delete from public.profiles where id='00000000-0000-4000-a000-000000000001';
insert into public.resources(name,id) values ('Public resource','00000000-0000-4000-a000-000000000003');
insert into public.courses(name,is_hidden) values ('Visible',false),('Hidden',true);
set local role authenticated;
set local request.jwt.claim.sub='00000000-0000-4000-a000-000000000001';
insert into public.profiles(id,display_name,email) values(auth.uid(),'First','first@example.invalid') on conflict(id) do nothing;
insert into public.profiles(id,display_name,email) values(auth.uid(),'Stale','first@example.invalid') on conflict(id) do nothing;
insert into public.survey_answers(user_id,question_id,answer) values(auth.uid(),'test','"first"');
insert into public.survey_answers(user_id,question_id,answer) values(auth.uid(),'test','"second"')
  on conflict(user_id,question_id) do update set answer=excluded.answer;
insert into public.saved_resources(user_id,resource_id) select auth.uid(),id from public.resources;
insert into public.resources(name,is_published) values('Draft',false);
insert into public.events(title,event_date,is_published) values('Draft',now(),false);
insert into public.questions(question,user_id,category) values ('Private feedback',auth.uid(),'Feedback'),('Public question',auth.uid(),'General');
insert into public.answers(question_id,user_id,answer) select id,auth.uid(),'Reply' from public.questions;
insert into public.community_posts(content,user_id) values ('Hello',auth.uid());
insert into storage.objects(bucket_id,name) values('documents',auth.uid()::text||'/test.png');
insert into public.user_documents(name,user_id,storage_path) values('Private',auth.uid(),auth.uid()::text||'/test.png');
do $$ begin
  assert (select display_name from profiles)='First', 'Repair must preserve existing data';
  assert (select answer from survey_answers)='"second"'::jsonb;
  assert (select count(*) from questions)=2;
  assert (select count(*) from saved_resources)=1;
  assert (select count(*) from user_documents)=1;
  assert (select count(*) from storage.objects)=1;
  assert not has_column_privilege('profiles','is_staff','UPDATE');
  begin
    perform delete_account();
    raise exception 'Account deletion did not protect files';
  exception when raise_exception then
    if sqlerrm not like 'Document files remain%' then raise; end if;
  end;
end $$;
set local role anon;
set local request.jwt.claim.sub='';
do $$ begin
  assert (select count(*) from resources)=1;
  assert (select count(*) from courses)=1;
  assert (select count(*) from questions)=1;
  assert (select count(*) from answers)=1;
  assert not exists(select from events);
  assert not exists(select from profiles);
  assert not exists(select from storage.objects);
  assert not has_function_privilege('delete_account()','EXECUTE');
end $$;
set local role authenticated;
set local request.jwt.claim.sub='00000000-0000-4000-a000-000000000002';
do $$ declare q uuid; a uuid; begin
  assert not exists(select from saved_resources);
  assert not exists(select from survey_answers);
  assert not exists(select from user_documents);
  assert not exists(select from storage.objects);
  assert (select count(*) from questions)=1;
  assert (select count(*) from community_posts)=1;
  select id into q from questions;
  select id into a from answers;
  assert upvote_question(q)=1;
  assert upvote_question(q)=1;
  assert upvote_answer(a)=1;
  assert upvote_answer(a)=1;
  assert not has_function_privilege('consume_casey_quota(text,boolean)','EXECUTE');
end $$;
insert into blocked_users(blocker_id,blocked_id) values(auth.uid(),'00000000-0000-4000-a000-000000000001');
do $$ begin
  assert not exists(select from questions);
  assert not exists(select from answers);
  assert not exists(select from community_posts);
end $$;
set local request.jwt.claim.sub='00000000-0000-4000-a000-000000000001';
delete from storage.objects where bucket_id='documents';
select public.delete_account();
reset role;
do $$ begin
  assert (select count(*) from auth.users)=1;
  assert not exists(select from saved_resources);
  assert not exists(select from survey_answers);
  assert not exists(select from user_documents);
  assert (select display_name from community_posts)='Deleted user';
end $$;
set local role service_role;
do $$ begin
  for i in 1..6 loop assert consume_casey_quota(repeat('a',64),false); end loop;
  assert not consume_casey_quota(repeat('a',64),false);
  for i in 1..12 loop assert consume_casey_quota(repeat('b',64),true); end loop;
  assert not consume_casey_quota(repeat('b',64),true);
end $$;
rollback;
