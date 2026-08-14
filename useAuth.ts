import { useEffect, useState } from 'react';
import { authService } from '@/services/authService';

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const session = await authService.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };
    checkAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    const result = await authService.signIn(email, password);
    if (result.success) {
      setUser(result.user);
      if (!import.meta.env.VITE_SUPABASE_URL?.includes('https://') || 
          import.meta.env.VITE_SUPABASE_URL?.includes('placeholder')) {
        localStorage.setItem('amanouz_admin', email);
      }
    }
    return result;
  };

  const signOut = async () => {
    await authService.signOut();
    setUser(null);
    localStorage.removeItem('amanouz_admin');
  };

  return { user, loading, signIn, signOut };
};
