import { useCallback, useMemo, useState } from "react";
import { clearAccessToken, readStoredUser, AUTH_USER_STORAGE_KEY, restoreTokenHeader } from "./authStorage";
import { AuthContext, type AuthContextValue } from "./auth-context";
import type { AuthUser } from "./auth.types";

restoreTokenHeader();

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(() => readStoredUser());

  function setUser(nextUser: AuthUser | null) {
    setUserState(nextUser);
    if (!nextUser) {
      localStorage.removeItem(AUTH_USER_STORAGE_KEY);
      return;
    }
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(nextUser));
  }

  const clearUser = useCallback(() => {
    setUser(null);
    clearAccessToken();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      setUser,
      clearUser,
    }),
    [user, clearUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}