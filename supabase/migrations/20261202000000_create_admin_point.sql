alter table public.points add column admin_creation_key uuid unique;

create or replace function public.create_admin_point(
  creation_key uuid, point_fields jsonb, detail_fields jsonb
)
returns public.points
language plpgsql
security invoker
set search_path = ''
as $$
declare
  input public.points := jsonb_populate_record(null::public.points, point_fields);
  details public.point_details := jsonb_populate_record(null::public.point_details, detail_fields);
  created public.points;
  next_number bigint;
begin
  if creation_key is null
    or nullif(trim(input.point_name), '') is null
    or nullif(trim(input.category), '') is null
    or nullif(trim(input.type), '') is null
    or input.km is null or input.km < 0
    or input.latitude is null or input.latitude not between -90 and 90
    or input.longitude is null or input.longitude not between -180 and 180
  then
    raise exception 'Missing or invalid point fields' using errcode = '22023';
  end if;

  -- Serialize ID allocation so concurrent admin saves cannot select the same number.
  perform pg_advisory_xact_lock(17431, 1);
  select * into created from public.points where admin_creation_key = creation_key;
  if found then
    return created;
  end if;

  select coalesce(max(substring(id from 4)::bigint), 0) + 1
    into next_number
    from public.points
    where id ~ '^pt_[0-9]+$';

  insert into public.points (
    id, point_name, category, type, km, latitude, longitude, elevation,
    crossroad_number, navigation_color, location_id, location_name, active, admin_creation_key
  ) values (
    'pt_' || lpad(next_number::text, greatest(4, length(next_number::text)), '0'),
    trim(input.point_name), input.category, input.type, input.km, input.latitude,
    input.longitude, input.elevation, input.crossroad_number, input.navigation_color,
    input.location_id, input.location_name, coalesce(details.active, true), creation_key
  ) returning * into created;

  insert into public.point_details (
    point_id, phone, email, website, opening_info, note, hikers_welcome, active,
    location_id, location_name, images
  ) values (
    created.id, details.phone, details.email, details.website, details.opening_info,
    details.note, coalesce(details.hikers_welcome, false), created.active,
    created.location_id, created.location_name, '[]'::jsonb
  );

  return created;
end;
$$;

revoke execute on function public.create_admin_point(uuid, jsonb, jsonb) from public, anon;
grant execute on function public.create_admin_point(uuid, jsonb, jsonb) to authenticated;
