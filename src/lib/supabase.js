import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zvwfahcohsfzjohobpht.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_W3BF0P3sJzoqhEY1y8nZIQ_Encv7t9R';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
