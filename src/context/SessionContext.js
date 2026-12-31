import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SAMPLE_ACCOUNTS } from '../data/sampleData';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState(SAMPLE_ACCOUNTS);

  const register = useCallback(
    (fields) => {
      const email = fields.email.trim().toLowerCase();
      const taken = accounts.some((account) => account.email.toLowerCase() === email);
      if (taken) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const account = {
        id: `acc${Date.now()}`,
        name: fields.name.trim(),
        email,
        password: fields.password,
        role: fields.role,
        society: fields.society,
      };
      setAccounts((prev) => [...prev, account]);
      return { ok: true };
    },
    [accounts]
  );

  const login = useCallback(
    (email, password, role) => {
      const target = email.trim().toLowerCase();
      const account = accounts.find((item) => item.email.toLowerCase() === target);
      if (!account || account.password !== password) {
        return { ok: false, error: 'Wrong email or password.' };
      }
      if (role && account.role !== role) {
        const label = role === 'admin' ? 'Society Admin' : 'Resident';
        return { ok: false, error: `This account is not a ${label} account.` };
      }
      setUser(account);
      return { ok: true, user: account };
    },
    [accounts]
  );

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ user, setUser, accounts, register, login, logout }),
    [user, accounts, register, login, logout]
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
