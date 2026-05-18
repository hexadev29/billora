import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import { APP_ROLES, decodePermissionBitmask } from "@/shared/access";
import { type User, type UserRole } from "../../types/user.types";

const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

type ApiUser = {
  id: string;
  name?: string | null;
  email: string;
  role?: string | null;
  status?: string | null;
  active?: boolean | null;
  perms?: number | null;
  lastLoginAt?: string | null;
};

function normalizeRole(roleRaw?: string | null): UserRole {
  return roleRaw?.toUpperCase() === "OWNER" ? APP_ROLES.OWNER : APP_ROLES.SHOP_USER;
}

function normalizeActive(status?: string | null, active?: boolean | null): boolean {
  if (typeof active === "boolean") return active;
  return status?.toLowerCase() === "active";
}

function formatLastLogin(lastLoginAt?: string | null): string {
  if (!lastLoginAt) return "Never";
  const date = new Date(lastLoginAt);
  if (Number.isNaN(date.getTime())) return "Never";
  return date.toLocaleString();
}

function mapApiUser(row: ApiUser): User {
  const role = normalizeRole(row.role);
  return {
    id: row.id,
    name: row.name?.trim() || row.email,
    email: row.email,
    role,
    isActive: normalizeActive(row.status, row.active),
    permissions: decodePermissionBitmask(role, row.perms),
    lastLogin: formatLastLogin(row.lastLoginAt),
  };
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchUsers() {
    setIsLoading(true);
    setError(null);

    const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (!accessToken) {
      setError("Authentication token missing. Please login again.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.get<ApiUser[]>("/users", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const rows = Array.isArray(response.data) ? response.data : [];
      setUsers(rows.map(mapApiUser));
    } catch (err) {
      let message = "Failed to load users.";
      if (err instanceof AxiosError) {
        const payload = err.response?.data as { message?: unknown } | undefined;
        if (typeof payload?.message === "string" && payload.message.trim()) {
          message = payload.message;
        } else if (err.response?.status === 401) {
          message = "Session expired. Please login again.";
        } else if (err.response?.status === 403) {
          message = "Only owners can access users list.";
        }
      }

      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  return {
    users,
    filteredUsers,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    isLoading,
    error,
    refetchUsers: fetchUsers,
  };
}
