import { createContext, useContext, useMemo, useState } from 'react';

// Remembers who is logged in (resident or society office) while the app is open.
// Next phase: Firebase Authentication keeps the login after the app is closed.
const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);

  const value = useMemo(() => ({ user, setUser }), [user]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return context;
}
