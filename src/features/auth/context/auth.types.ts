import type { AppPermission, AppRole } from "@/shared/access";

export type AuthUser = {
    role: AppRole | string,
    permissions?: AppPermission[];
    id?: string | number;
    name?: string;
    email?: string;
    storeId?: string;
    [key: string]: unknown;
}
