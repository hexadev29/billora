import type { AppPermission, AppRole } from "@/shared/access";

export type UserRole = AppRole;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  permissions: AppPermission[];
  lastLogin: string;
}
