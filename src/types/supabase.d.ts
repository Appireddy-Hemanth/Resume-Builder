declare module '@supabase/supabase-js' {
  import type { SupabaseClient } from '@supabase/supabase-js';
  export type { User, Session, AuthError } from '@supabase/supabase-js';
  export function createClient(url: string, key: string): SupabaseClient;
}