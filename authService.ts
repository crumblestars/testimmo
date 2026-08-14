import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export const ADMIN_EMAIL = 'amanouz.info@gmail.com';
export const ADMIN_PASSWORD = '12345azerty';

export const authService = {
  async signIn(email: string, password: string) {
    if (!isSupabaseConfigured()) {
      // Accès administrateur (mode local)
      if (
        email.trim().toLowerCase() === ADMIN_EMAIL &&
        password === ADMIN_PASSWORD
      ) {
        return { success: true, user: { email: ADMIN_EMAIL } };
      }
      return { success: false, error: 'Email ou mot de passe incorrect' };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return { success: false, error: error.message };
    return { success: true, user: data.user };
  },

  async signOut() {
    if (!isSupabaseConfigured()) {
      return { success: true };
    }
    const { error } = await supabase.auth.signOut();
    if (error) return { success: false, error: error.message };
    return { success: true };
  },

  async getSession() {
    if (!isSupabaseConfigured()) {
      const session = localStorage.getItem('amanouz_admin');
      return session ? { user: { email: session } } : null;
    }
    const { data } = await supabase.auth.getSession();
    return data.session;
  },
};
