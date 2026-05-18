import api from "../../../api/axios";
import type { AuthUser } from "./auth.types";

export const AUTH_USER_STORAGE_KEY = "billora_auth_user";
export const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

export function readStoredUser(): AuthUser | null {
    try{
        const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
        if(!raw) return null;

        const parsed = JSON.parse(raw);
        if(!parsed || typeof parsed !== "object") return null;
        if(typeof (parsed as {role?: unknown}).role != "string") return null;

        return parsed as AuthUser
    }catch{
        return null;
    }
}

export function restoreTokenHeader() {
    const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
}

export function setAccessToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export function clearAccessToken(){
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    delete api.defaults.headers.common["Authorization"];
}