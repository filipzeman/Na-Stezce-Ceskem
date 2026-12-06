-- Explicit names identify the source type. Unspecified sources stay under Ostatní.
update public.points
set
  category = case when type = 'zdroj_vody' then 'voda' else 'jidlo' end,
  type = case
    when type is distinct from 'zdroj_vody' then type
    when lower(point_name) ~ '\mpotok\M' then 'potok'
    when id = 'pt_0145' or lower(point_name) ~ '\m(pramen|prameny|studánka)\M' then 'pramen'
    else 'voda_ostatni'
  end
where category = 'obcerstveni';
