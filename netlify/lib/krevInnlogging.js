/**
 * Krever gyldig Supabase-innlogging. Hindrer at uvedkommende kan bruke
 * AI-genereringen eller sende e-post fra kontakt@prismal.no.
 * Nøkkelen er den offentlige klientnøkkelen (samme som i src/lib/supabase.js).
 */
const SUPABASE_URL = 'https://hqgjcqvnmwixmscxlakk.supabase.co'
const SUPABASE_KEY = 'sb_publishable_AA5ijeJXvpCgAAXbga_OOA_Frhn8LvV'

exports.hentBruker = async (event) => {
  const auth = event.headers?.authorization || event.headers?.Authorization || ''
  if (!/^Bearer \S+$/.test(auth)) return null
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: auth },
    })
    if (!res.ok) return null
    const bruker = await res.json()
    return bruker?.id ? bruker : null
  } catch {
    return null
  }
}
