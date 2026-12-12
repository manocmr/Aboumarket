-- =====================================================================
-- Mise à jour : AVIS CLIENTS + GESTION DU STOCK
-- À coller dans Supabase > SQL Editor, puis "Run".
-- À lancer APRÈS schema.sql. Peut être relancé sans danger.
-- =====================================================================

-- ---------- Stock ----------
-- stock vide (null) = illimité ; 0 = épuisé
alter table public.products add column if not exists stock integer;
alter table public.products drop constraint if exists products_stock_check;
alter table public.products add constraint products_stock_check check (stock is null or stock >= 0);

-- ---------- Note moyenne (tenue à jour automatiquement) ----------
alter table public.products add column if not exists rating_avg   numeric(2,1) not null default 0;
alter table public.products add column if not exists rating_count integer      not null default 0;

-- ---------- Avis ----------
create table if not exists public.reviews (
  id         bigint generated always as identity primary key,
  product_id bigint not null references public.products(id) on delete cascade,
  author     text not null check (char_length(author) between 1 and 60),
  rating     smallint not null check (rating between 1 and 5),
  comment    text not null default '' check (char_length(comment) <= 600),
  reply      text not null default '' check (char_length(reply) <= 600),   -- réponse du vendeur
  created_at timestamptz not null default now()
);
create index if not exists reviews_product_idx on public.reviews(product_id, created_at desc);

alter table public.reviews enable row level security;
drop policy if exists "avis visibles"        on public.reviews;
drop policy if exists "admin répond avis"    on public.reviews;
drop policy if exists "admin supprime avis"  on public.reviews;
create policy "avis visibles" on public.reviews for select
  using (public.is_admin() or exists (select 1 from public.products p where p.id = product_id and p.active));
create policy "admin répond avis"   on public.reviews for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime avis" on public.reviews for delete using (public.is_admin());
-- Aucune policy d'insertion : les clients passent par add_review() uniquement.

grant select on public.reviews to anon, authenticated;
grant update (reply), delete on public.reviews to authenticated;

-- Recalcule la note moyenne du produit à chaque avis ajouté ou supprimé
create or replace function public.refresh_rating() returns trigger
language plpgsql security definer set search_path = public as $$
declare pid bigint;
begin
  if tg_op = 'DELETE' then pid := old.product_id; else pid := new.product_id; end if;
  update public.products p
     set rating_count = s.n, rating_avg = coalesce(s.a, 0)
    from (select count(*)::int n, round(avg(rating), 1) a from public.reviews where product_id = pid) s
   where p.id = pid;
  return null;
end $$;
drop trigger if exists reviews_rating on public.reviews;
create trigger reviews_rating after insert or delete on public.reviews
  for each row execute function public.refresh_rating();

-- Ajout d'un avis par un client (validation + anti-spam simple)
create or replace function public.add_review(p_product bigint, p_author text, p_rating integer, p_comment text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_at timestamptz;
begin
  p_author := btrim(coalesce(p_author, '')); p_comment := btrim(coalesce(p_comment, ''));
  if p_author = '' or char_length(p_author) > 60 then raise exception 'Nom invalide'; end if;
  if p_rating is null or p_rating not between 1 and 5 then raise exception 'Note invalide'; end if;
  if char_length(p_comment) > 600 then raise exception 'Commentaire trop long'; end if;
  if not exists (select 1 from public.products where id = p_product and active) then raise exception 'Produit invalide'; end if;
  if (select count(*) from public.reviews where product_id = p_product and created_at > now() - interval '10 minutes') >= 5 then
    raise exception 'Trop d''avis, réessayez plus tard';
  end if;
  insert into public.reviews(product_id, author, rating, comment)
  values (p_product, p_author, p_rating, p_comment) returning id, created_at into v_id, v_at;
  return jsonb_build_object('id', v_id, 'created_at', v_at);
end $$;
revoke all on function public.add_review(bigint, text, integer, text) from public;
grant execute on function public.add_review(bigint, text, integer, text) to anon, authenticated;

-- ---------- Commande : vérifie et décompte le stock ----------
create or replace function public.create_order(
  p_name text, p_phone text, p_address text, p_payment text, p_items jsonb
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_ref text; v_total integer := 0; v_id bigint;
  it jsonb; v_prod public.products; v_qty integer;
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
    -- "for update" verrouille le produit : deux clients ne peuvent pas acheter le dernier article en même temps
    select * into v_prod from public.products where id = (it ->> 'id')::bigint and active for update;
    if v_prod.id is null or v_qty < 1 or v_qty > 99 then raise exception 'Produit invalide'; end if;
    if v_prod.stock is not null and v_prod.stock < v_qty then
      raise exception 'STOCK_INSUFFISANT' using detail = v_prod.id::text;
    end if;
    update public.products set stock = stock - v_qty where id = v_prod.id and stock is not null;
    insert into public.order_items(order_id, product_id, name, price, qty) values (v_id, v_prod.id, v_prod.name, v_prod.price, v_qty);
    v_total := v_total + v_prod.price * v_qty;
  end loop;

  update public.orders set total = v_total where id = v_id;
  return jsonb_build_object('ref', v_ref, 'total', v_total);
end $$;
revoke all on function public.create_order(text,text,text,text,jsonb) from public;
grant execute on function public.create_order(text,text,text,text,jsonb) to anon, authenticated;

-- ---------- Annulation : le stock est remis automatiquement ----------
-- Commande passée en « annulée »      -> les articles reviennent en stock
-- Commande sortie de « annulée »      -> les articles sont de nouveau retirés
-- Commande « nouvelle » supprimée     -> les articles reviennent en stock
create or replace function public.order_stock_sync() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_order bigint; v_sign integer := 0;
begin
  if tg_op = 'UPDATE' then
    v_order := new.id;
    if new.status = 'annulée' and old.status <> 'annulée' then v_sign := 1;
    elsif old.status = 'annulée' and new.status <> 'annulée' then v_sign := -1; end if;
  elsif tg_op = 'DELETE' then
    v_order := old.id;
    if old.status = 'nouvelle' then v_sign := 1; end if;
  end if;

  if v_sign <> 0 then
    update public.products p
       set stock = greatest(p.stock + v_sign * i.q, 0)
      from (select product_id, sum(qty)::int q from public.order_items where order_id = v_order group by product_id) i
     where p.id = i.product_id and p.stock is not null;
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
drop trigger if exists orders_stock_upd on public.orders;
drop trigger if exists orders_stock_del on public.orders;
create trigger orders_stock_upd after update of status on public.orders
  for each row execute function public.order_stock_sync();
create trigger orders_stock_del before delete on public.orders
  for each row execute function public.order_stock_sync();
