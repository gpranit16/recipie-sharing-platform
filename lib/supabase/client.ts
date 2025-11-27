import { createClient } from '@supabase/supabase-js';
import type { Database } from '../database.types';

// Get Supabase URL and anon key from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const isVitest = typeof process !== 'undefined' && !!process.env.VITEST_WORKER_ID;

let supabaseInstance: ReturnType<typeof createClient<Database>> | any = null;
if (supabaseUrl && supabaseAnonKey) {
  supabaseInstance = createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
} else if (isVitest) {
  // Provide a lightweight mock so component tests that import supabase don't explode.
  const builder = {
    select: () => Promise.resolve({ data: null, error: null }),
    eq: () => builder,
    in: () => builder,
    order: () => builder,
    limit: () => builder,
    maybeSingle: () => Promise.resolve({ data: null, error: null }),
    single: () => Promise.resolve({ data: null, error: null }),
    upsert: () => builder,
    insert: () => builder,
    update: () => builder,
    delete: () => builder,
  } as any;
  supabaseInstance = {
    auth: {
      signInWithOAuth: async () => ({ data: {}, error: null }),
      signInWithPassword: async () => ({ data: { user: { id: 'test-user' } }, error: null }),
      signUp: async () => ({ data: { user: { id: 'test-user' } }, error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } }, error: null }),
    },
    from: () => builder,
  };
} else {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = supabaseInstance as ReturnType<typeof createClient<Database>>;

