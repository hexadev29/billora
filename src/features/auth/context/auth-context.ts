import { createContext } from "react";
import type { AuthUser } from "./auth.types";

export type AuthContextValue = {
    user: AuthUser | null;
    isAuthenticated: boolean;
    setUser: (user: AuthUser | null) => void;
    clearUser: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);