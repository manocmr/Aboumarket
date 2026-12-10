-- =====================================================================
-- Boutique : schéma Supabase (à coller dans SQL Editor, puis "Run")
-- 1) Remplace 'EMAIL_DE_TON_POTE' par l'email du compte admin (ligne plus bas)
-- 2) Lance le script UNE seule fois
-- =====================================================================

-- ---------- Tables ----------
create table if not exists public.products (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 120),
  category    text not null default '' check (char_length(category) <= 60),
  description text not null default '' check (char_length(description) <= 1000),
  price       integer not null check (price >= 0),
  image_url   text not null default '',
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.orders (
  id            bigint generated always as identity primary key,
  ref           text not null unique,
  customer_name text not null,
  phone         text not null,
  address       text not null,
  payment       text not null check (payment in ('bankily','cod')),
  status        text not null default 'nouvelle'
                check (status in ('nouvelle','payée','expédiée','livrée','annulée')),
  total         integer not null,
  created_at    timestamptz not null default now()
);

create table if not exists public.order_items (
  id         bigint generated always as identity primary key,
  order_id   bigint not null references public.orders(id) on delete cascade,
  product_id bigint,
  name       text not null,
  price      integer not null,
  qty        integer not null check (qty between 1 and 99)
);

-- Liste des administrateurs (emails autorisés à gérer la boutique)
create table if not exists public.admins (email text primary key);
insert into public.admins(email) values ('EMAIL_DE_TON_POTE') on conflict do nothing;

-- ---------- Fonction : suis-je admin ? ----------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));
$$;

-- ---------- Sécurité (RLS) ----------
alter table public.products    enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;
alter table public.admins      enable row level security;   -- aucune policy = personne n'y accède

drop policy if exists "produits visibles"      on public.products;
drop policy if exists "admin gère produits"    on public.products;
drop policy if exists "admin lit commandes"    on public.orders;
drop policy if exists "admin modifie commandes" on public.orders;
drop policy if exists "admin supprime commandes" on public.orders;
drop policy if exists "admin lit lignes"       on public.order_items;

create policy "produits visibles"       on public.products for select using (active or public.is_admin());
create policy "admin gère produits"     on public.products for all    using (public.is_admin()) with check (public.is_admin());
create policy "admin lit commandes"     on public.orders   for select using (public.is_admin());
create policy "admin modifie commandes" on public.orders   for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime commandes" on public.orders  for delete using (public.is_admin());
create policy "admin lit lignes"        on public.order_items for select using (public.is_admin());
-- Aucune policy d'insertion sur orders/order_items : les clients passent par create_order() uniquement.

-- ---------- Droits d'accès à l'API (minimum nécessaire) ----------
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select, update, delete on public.orders to authenticated;
grant select on public.order_items to authenticated;
grant usage, select on all sequences in schema public to authenticated;
-- La table admins n'a aucun droit : elle n'est lue que par is_admin().

-- ---------- Création de commande (le total est calculé ICI, pas par le navigateur) ----------
create or replace function public.create_order(
  p_name text, p_phone text, p_address text, p_payment text, p_items jsonb
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_ref text; v_total integer := 0; v_id bigint;
  it jsonb; v_prod public.products; v_qty integer; v_count integer := 0;
begin
  p_name := btrim(coalesce(p_name,'')); p_phone := btrim(coalesce(p_phone,'')); p_address := btrim(coalesce(p_address,''));
  if p_name = '' or p_phone = '' or p_address = '' then raise exception 'Informations incomplètes'; end if;
  if char_length(p_name) > 100 or char_length(p_phone) > 30 or char_length(p_address) > 300 then raise exception 'Champ trop long'; end if;
  if p_payment not in ('bankily','cod') then raise exception 'Paiement invalide'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) not between 1 and 50 then raise exception 'Panier invalide'; end if;

  loop
    v_ref := 'CMD-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from public.orders where ref = v_ref);
  end loop;

  insert into public.orders(ref, customer_name, phone, address, payment, total)
  values (v_ref, p_name, p_phone, p_address, p_payment, 0) returning id into v_id;

  for it in select * from jsonb_array_elements(p_items) loop
    v_qty := coalesce((it ->> 'qty')::integer, 0);
    select * into v_prod from public.products where id = (it ->> 'id')::bigint and active;
    if v_prod.id is null or v_qty < 1 or v_qty > 99 then raise exception 'Produit invalide'; end if;
    insert into public.order_items(order_id, product_id, name, price, qty) values (v_id, v_prod.id, v_prod.name, v_prod.price, v_qty);
    v_total := v_total + v_prod.price * v_qty;
    v_count := v_count + 1;
  end loop;

  update public.orders set total = v_total where id = v_id;
  return jsonb_build_object('ref', v_ref, 'total', v_total);
end $$;

revoke all on function public.create_order(text,text,text,text,jsonb) from public;
grant execute on function public.create_order(text,text,text,text,jsonb) to anon, authenticated;

-- ---------- Stockage des photos ----------
insert into storage.buckets (id, name, public) values ('products', 'products', true) on conflict (id) do nothing;

drop policy if exists "admin envoie photos"    on storage.objects;
drop policy if exists "admin modifie photos"   on storage.objects;
drop policy if exists "admin supprime photos"  on storage.objects;
create policy "admin envoie photos"   on storage.objects for insert with check (bucket_id = 'products' and public.is_admin());
create policy "admin modifie photos"  on storage.objects for update using (bucket_id = 'products' and public.is_admin());
create policy "admin supprime photos" on storage.objects for delete using (bucket_id = 'products' and public.is_admin());
