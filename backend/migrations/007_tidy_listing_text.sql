-- Migration 007 — clean up listing text saved before the Worker tidied it.
-- Safe to re-run. New listings are tidied on save by tidyListingText
-- (backend/src/lib/text.ts) and normalizeCity (backend/src/lib/city.ts);
-- keep the word rules below in sync with text.ts.

-- One town, one spelling ("Chetipuzha" and "Chethipuzha" showed up twice).
UPDATE properties SET city = 'Chethipuzha' WHERE lower(btrim(city)) = 'chetipuzha';

-- Session-only helpers; nothing is left behind in the schema.
CREATE FUNCTION pg_temp.tidy_word(w text, pos bigint) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE
    WHEN lower(w) = 'pg' THEN 'PG'
    WHEN lower(w) = 'pgs' THEN 'PGs'
    WHEN lower(w) IN ('sb', 'cms', 'nss', 'tkm', 'mes', 'nit', 'iit', 'iim', 'cet', 'gec', 'cusat', 'ksrtc') THEN upper(w)
    WHEN w <> lower(w) THEN w
    WHEN pos > 1 AND w IN ('of', 'and', 'the', 'to', 'in', 'at') THEN w
    ELSE upper(left(w, 1)) || substr(w, 2)
  END
$$;

CREATE FUNCTION pg_temp.tidy(t text) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT string_agg(pg_temp.tidy_word(w, n), ' ' ORDER BY n)
  FROM regexp_split_to_table(btrim(regexp_replace(t, '\s+', ' ', 'g')), ' ') WITH ORDINALITY AS x(w, n)
$$;

-- "Dcruz boys pg" → "Dcruz Boys PG", "janvee paying guest" → "Janvee Paying Guest".
UPDATE properties SET name = pg_temp.tidy(name)
WHERE name IS NOT NULL AND btrim(name) <> '' AND name IS DISTINCT FROM pg_temp.tidy(name);

-- "near sb college" → "Near SB College".
UPDATE properties SET landmark = pg_temp.tidy(landmark)
WHERE landmark IS NOT NULL AND btrim(landmark) <> '' AND landmark IS DISTINCT FROM pg_temp.tidy(landmark);

-- Known misspelling: "Near kristy Jyoti" → "Near Kristu Jyoti".
UPDATE properties SET landmark = regexp_replace(landmark, 'kristy(\s+)jyoti', 'Kristu\1Jyoti', 'gi')
WHERE landmark ~* 'kristy\s+jyoti';
