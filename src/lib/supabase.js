import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hqgjcqvnmwixmscxlakk.supabase.co'
const supabaseKey = 'sb_publishable_AA5ijeJXvpCgAAXbga_OOA_Frhn8LvV'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Autorisasjonsheader for Netlify Functions som krever innlogging
export async function authHeader() {
  const { data: { session } } = await supabase.auth.getSession()
  return session ? { Authorization: `Bearer ${session.access_token}` } : {}
}
