import { createClient } from '@supabase/supabase-js';

// Projet Supabase Amanouz Groupement.
// La clé "publishable" est publique par nature (protégée par les policies RLS).
const DEFAULT_SUPABASE_URL = 'https://rtspiyhkoarkrfxcatft.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_WMk-jAuLQ_BABeQyCimsBA_Bo-z15nD';

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) || DEFAULT_SUPABASE_URL;
const supabaseKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  DEFAULT_SUPABASE_KEY;

// Les nouvelles clés « sb_publishable_… » ne sont pas des JWT :
// PostgREST refuse un en-tête Authorization: Bearer <clé opaque>.
// On ne transmet donc que l'en-tête apikey pour ces clés.
const isOpaqueKey = supabaseKey.startsWith('sb_');

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      if (isOpaqueKey && headers.get('Authorization') === `Bearer ${supabaseKey}`) {
        headers.delete('Authorization');
      }
      headers.set('apikey', supabaseKey);
      return fetch(input, { ...init, headers });
    },
  },
});

export const isSupabaseConfigured = () =>
  Boolean(supabaseUrl && supabaseKey && !supabaseUrl.includes('placeholder'));
