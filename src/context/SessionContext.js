import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

const SessionContext = createContext(null);

async function loadProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error || !data) return null;
  return { id: data.id, name: data.name, role: data.role, society: data.society };
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (active && data.session) {
        const profile = await loadProfile(data.session.user.id);
        if (active) setUser(profile);
      }
      if (active) setInitializing(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async ({ name, email, password, role, society }) => {
    const cleanSociety = (society || '').trim();
    if (!cleanSociety) return { ok: false, error: 'Please choose or enter a society.' };

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) return { ok: false, error: error.message };
    const userId = data.user?.id;
    if (!userId) return { ok: false, error: 'Could not create the account.' };

    // A society admin creates their society (if it does not already exist).
    if (role === 'admin') {
      const { error: societyError } = await supabase
        .from('societies')
        .upsert({ name: cleanSociety }, { onConflict: 'name', ignoreDuplicates: true });
      if (societyError) {
        await supabase.auth.signOut();
        return { ok: false, error: societyError.message };
      }
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .insert({ id: userId, name: name.trim(), role, society: cleanSociety });
    await supabase.auth.signOut();
    if (profileError) return { ok: false, error: profileError.message };
    return { ok: true };
  }, []);

  const listSocieties = useCallback(async () => {
    const { data, error } = await supabase.from('societies').select('name').order('name');
    if (error) return [];
    return (data ?? []).map((row) => row.name);
  }, []);

  // Society admin: list the residents registered in the admin's own society.
  // Row Level Security makes sure an admin only ever sees their own society's residents.
  const listResidents = useCallback(async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, name, society')
      .eq('role', 'resident')
      .order('name');
    if (error) return { ok: false, error: error.message, residents: [] };
    return { ok: true, residents: data ?? [] };
  }, []);

  const login = useCallback(async (email, password, role) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) return { ok: false, error: 'Wrong email or password.' };

    const profile = await loadProfile(data.user.id);
    if (!profile) {
      await supabase.auth.signOut();
      return { ok: false, error: 'Profile not found for this account.' };
    }
    if (role && profile.role !== role) {
      await supabase.auth.signOut();
      const label = role === 'admin' ? 'Society Admin' : 'Resident';
      return { ok: false, error: `This account is not a ${label} account.` };
    }
    setUser(profile);
    return { ok: true, user: profile };
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await supabase.auth.signOut();
  }, []);

  const value = useMemo(
    () => ({ user, initializing, register, login, logout, listSocieties, listResidents }),
    [user, initializing, register, login, logout, listSocieties, listResidents]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return context;
}
