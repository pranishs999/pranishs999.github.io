create extension if not exists pgcrypto;
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade,created_at timestamptz not null default now());
create or replace function public.is_portfolio_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.admin_users where user_id=auth.uid()); $$;
revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to authenticated;

create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,slug text not null unique,category text not null default 'Web',description text not null,technologies text[] not null default '{}',status text not null default 'In progress',repo_url text,live_url text,image_url text,is_featured boolean not null default false,is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());
create table if not exists public.experience(id uuid primary key default gen_random_uuid(),role text not null,organization text not null,location text,start_date text not null,end_date text,description text not null,is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());
create table if not exists public.education(id uuid primary key default gen_random_uuid(),qualification text not null,institution text not null,location text,start_date text not null,end_date text,description text,is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());
create table if not exists public.achievements(id uuid primary key default gen_random_uuid(),title text not null,detail text,kind text,year text,is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());
create table if not exists public.certifications(id uuid primary key default gen_random_uuid(),title text not null,issuer text,issued_at text,image_url text,credential_url text,is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());
create table if not exists public.skills(id uuid primary key default gen_random_uuid(),name text not null,category text not null,proficiency integer check(proficiency between 0 and 100),is_published boolean not null default false,order_index integer not null default 0,created_at timestamptz not null default now());

do $$ declare t text; begin foreach t in array array['projects','experience','education','achievements','certifications','skills'] loop
execute format('alter table public.%I enable row level security',t);
execute format('drop policy if exists "Public read published" on public.%I',t);
execute format('create policy "Public read published" on public.%I for select to anon,authenticated using (is_published=true)',t);
execute format('drop policy if exists "Admin manage content" on public.%I',t);
execute format('create policy "Admin manage content" on public.%I for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin())',t);
end loop; end $$;
alter table public.admin_users enable row level security;
create policy "Admin can read own row" on public.admin_users for select to authenticated using(user_id=auth.uid());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portfolio-assets','portfolio-assets',true,10485760,array['image/jpeg','image/png','image/webp','image/avif']) on conflict(id) do nothing;
create policy "Public read portfolio assets" on storage.objects for select to anon,authenticated using(bucket_id='portfolio-assets');
create policy "Admins upload portfolio assets" on storage.objects for insert to authenticated with check(bucket_id='portfolio-assets' and public.is_portfolio_admin());
create policy "Admins update portfolio assets" on storage.objects for update to authenticated using(bucket_id='portfolio-assets' and public.is_portfolio_admin()) with check(bucket_id='portfolio-assets' and public.is_portfolio_admin());
create policy "Admins delete portfolio assets" on storage.objects for delete to authenticated using(bucket_id='portfolio-assets' and public.is_portfolio_admin());

insert into public.experience(role,organization,location,start_date,end_date,description,is_published,order_index) values
('Computer Teacher','Zenith International Secondary School','Hetauda','May 2025','April 2026','Teaching Computer Science with a focus on Python, C/C++ and SQL; designing practical learning activities and curriculum materials.',false,1),
('Primary Teacher','Ratna Mitra Shikshya Sadan','Hetauda','May 2024','April 2025','Taught Classes 1–4 across English, Mathematics and Science; developed lesson plans and student assessment activities.',false,2);
insert into public.education(qualification,institution,location,start_date,end_date,description,is_published,order_index) values
('BSc. Computer Science & Information Technology','Hetauda City College','Hetauda','December 2024','Present','Undergraduate study across core computer science and information technology subjects.',false,1),
('+2 Science','New Capital College','Tandi','2020','2022','Higher secondary education in the Science stream.',false,2);

-- Initial project records are drafts so they can be reviewed before publication.
insert into public.projects(title,slug,category,description,technologies,status,repo_url,is_published,order_index) values
('ALDRA','aldra','AI / Machine Learning','Research into adaptive model quantization and resource-aware AI inference.','{"Python","Machine Learning","Quantization"}','Research in progress',null,false,1),
('NIV','niv','On-device AI / Android','A local-first Android AI assistant concept exploring on-device intelligence, voice interaction and a model-independent architecture.','{"Kotlin","Jetpack Compose","C++"}','Prototype',null,false,2),
('Bakaiya Krishi Saathi','bakaiya-krishi-saathi','Android / Agriculture','A Nepali-first, offline-first agricultural information app covering crop guidance, pest management and livestock knowledge.','{"Android","Kotlin","Offline-first"}','Prototype',null,false,3),
('Ollama Dashboard','ollama-dashboard','Local AI','A dashboard for managing local language models and interacting with Ollama through a browser-based interface.','{"Python","Ollama","LLMs"}','Repository available','https://github.com/pranishs999/ollama_dashboard',false,4),
('Library Management System','library-management-system','Web application','A Django-based library management application with cataloguing workflows and an administrative interface.','{"Python","Django","Database"}','Repository available','https://github.com/pranishs999/Library_Management_system-LMS',false,5),
('AVA','ava','Python / Automation','A Python-based virtual assistant project exploring conversational interaction and local task automation.','{"Python","Automation"}','Repository available','https://github.com/pranishs999/AVA',false,6),
('Weather App','weather-app','Web / API','A weather application integrating real-time weather data with a Django application.','{"Django","API"}','Repository available','https://github.com/pranishs999/Weather-app',false,7),
('Portfolio','portfolio','Web / Frontend','Personal portfolio website showcasing projects, experience and technical skills.','{"HTML","CSS","JavaScript"}','Repository available','https://github.com/pranishs999/Portfolio',false,8)
on conflict (slug) do nothing;

insert into public.achievements(title,detail,kind,year,is_published,order_index) values
('BIC Hackathon v1.0','3rd Place','Hackathon','2023',false,1),
('U-Tech Hackathon Alpha','Participant','Hackathon',null,false,2),
('BIC Hackathon v2.0','Participant','Hackathon','2024',false,3),
('Regional OSM Hack Fest','Participant · Chitwan','Hackathon','2023',false,4);

insert into public.certifications(title,issuer,issued_at,is_published,order_index) values
('Data Science with Python','Simplilearn',null,false,1),
('HTB Workshop','Forbes College','2022',false,2),
('3-Day Python Workshop','CSIT Association / Birendra IT Club',null,false,3),
('WordPress Workshop','NepTech Hub',null,false,4),
('AI Bootcamp','Volunteer',null,false,5);

insert into public.skills(name,category,proficiency,is_published,order_index) values
('Python','Languages',90,false,1),('C / C++','Languages',70,false,2),('JavaScript','Languages',null,false,3),
('Django','Backend',85,false,4),('Flask','Backend',80,false,5),('REST API','Backend',null,false,6),
('HTML & CSS','Web',90,false,7),('Tailwind CSS','Web',85,false,8),('SQL / Databases','Data',75,false,9),
('NumPy / Pandas','AI & Data',null,false,10),('Ollama','AI & Data',null,false,11),('OpenCV','AI & Data',null,false,12),
('Git / GitHub','Tools',null,false,13),('Linux / Bash','Tools',null,false,14),('PostgreSQL / SQLite','Tools',null,false,15),
('WordPress / Figma','Tools',null,false,16),('Graphics Design','Other',60,false,17);
