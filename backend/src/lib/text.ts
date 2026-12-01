// Owners type listing names and landmarks in any case ("dcruz boys pg",
// "near sb college"). Words typed all in lowercase get a capital; words the
// owner capitalised themselves ("DCruz", "SH") are left alone. Keep in sync
// with pg_temp.tidy_word in migrations/007_tidy_listing_text.sql.
const SHORT_FORMS = new Set(['sb', 'cms', 'nss', 'tkm', 'mes', 'nit', 'iit', 'iim', 'cet', 'gec', 'cusat', 'ksrtc'])
const SMALL_WORDS = new Set(['of', 'and', 'the', 'to', 'in', 'at'])

export function tidyListingText(raw: unknown): string {
  const cleaned = String(raw ?? '').trim().replace(/\s+/g, ' ')
  if (!cleaned) return ''
  return cleaned
    .split(' ')
    .map((word, i) => {
      const lower = word.toLowerCase()
      if (lower === 'pg') return 'PG'
      if (lower === 'pgs') return 'PGs'
      if (SHORT_FORMS.has(lower)) return word.toUpperCase()
      if (word !== lower) return word
      if (i > 0 && SMALL_WORDS.has(word)) return word
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
}
