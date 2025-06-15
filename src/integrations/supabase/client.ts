
import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

const supabaseUrl = 'https://wvmobsleehogsqmewifo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2bW9ic2xlZWhvZ3NxbWV3aWZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkwOTIzMjUsImV4cCI6MjA2NDY2ODMyNX0.VnvSeiqQiHqrQ0JDdP1v4a8qhC-De-dTnKl_xPpOurI'

export const supabase = createClient<Database>(supabaseUrl, supabaseKey, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
})
