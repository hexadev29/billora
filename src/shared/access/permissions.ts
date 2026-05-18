export const APP_ROLES = {
  OWNER: "owner",
  SHOP_USER: "shop_user",
} as const;

export type AppRole = (typeof APP_ROLES)[keyof typeof APP_ROLES];

export const APP_PERMISSIONS = {
  FULL_ACCESS: "FULL_ACCESS",
  CREATE_INVOICE: "CREATE_INVOICE",
  MANAGE_PRODUCTS: "MANAGE_PRODUCTS",
  VIEW_PROFIT: "VIEW_PROFIT",
  MANAGE_STOCK: "MANAGE_STOCK",
  VIEW_STOCK: "VIEW_STOCK",
  MANAGE_PURCHASE_ORDERS: "MANAGE_PURCHASE_ORDERS",
  VIEW_REPORTS: "VIEW_REPORTS",
  MANAGE_USERS: "MANAGE_USERS",
  MANAGE_STORES: "MANAGE_STORES",
  MANAGE_SETTINGS: "MANAGE_SETTINGS",
} as const;

export type AppPermission =
  (typeof APP_PERMISSIONS)[keyof typeof APP_PERMISSIONS];

export const PERMISSION_ORDER: AppPermission[] = [
  APP_PERMISSIONS.CREATE_INVOICE,
  APP_PERMISSIONS.MANAGE_PRODUCTS,
  APP_PERMISSIONS.VIEW_PROFIT,
  APP_PERMISSIONS.MANAGE_STOCK,
  APP_PERMISSIONS.VIEW_STOCK,
  APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  APP_PERMISSIONS.VIEW_REPORTS,
  APP_PERMISSIONS.MANAGE_USERS,
  APP_PERMISSIONS.MANAGE_STORES,
  APP_PERMISSIONS.MANAGE_SETTINGS,
];

export const PERMISSION_LABELS: Record<AppPermission, string> = {
  [APP_PERMISSIONS.FULL_ACCESS]: "Full Access",
  [APP_PERMISSIONS.CREATE_INVOICE]: "Create Invoice",
  [APP_PERMISSIONS.MANAGE_PRODUCTS]: "Manage Products",
  [APP_PERMISSIONS.VIEW_PROFIT]: "View Profit",
  [APP_PERMISSIONS.MANAGE_STOCK]: "Manage Stock",
  [APP_PERMISSIONS.VIEW_STOCK]: "View Stock",
  [APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS]: "Manage Purchase Orders",
  [APP_PERMISSIONS.VIEW_REPORTS]: "View Reports",
  [APP_PERMISSIONS.MANAGE_USERS]: "Manage Users",
  [APP_PERMISSIONS.MANAGE_STORES]: "Manage Stores",
  [APP_PERMISSIONS.MANAGE_SETTINGS]: "Manage Settings",
};

const PERMISSION_ALIASES: Record<string, AppPermission> = {
  FULL_ACCESS: APP_PERMISSIONS.FULL_ACCESS,
  "Full Access": APP_PERMISSIONS.FULL_ACCESS,
  CREATE_INVOICE: APP_PERMISSIONS.CREATE_INVOICE,
  "Create Invoice": APP_PERMISSIONS.CREATE_INVOICE,
  EDIT_PRODUCTS: APP_PERMISSIONS.MANAGE_PRODUCTS,
  "Edit Products": APP_PERMISSIONS.MANAGE_PRODUCTS,
  MANAGE_PRODUCTS: APP_PERMISSIONS.MANAGE_PRODUCTS,
  "Manage Products": APP_PERMISSIONS.MANAGE_PRODUCTS,
  VIEW_PROFIT: APP_PERMISSIONS.VIEW_PROFIT,
  "View Profit": APP_PERMISSIONS.VIEW_PROFIT,
  MANAGE_STOCK: APP_PERMISSIONS.MANAGE_STOCK,
  "Manage Stock": APP_PERMISSIONS.MANAGE_STOCK,
  VIEW_STOCK: APP_PERMISSIONS.VIEW_STOCK,
  "View Stock": APP_PERMISSIONS.VIEW_STOCK,
  MANAGE_PURCHASE_ORDERS: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  "Manage Purchase Orders": APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  VIEW_REPORTS: APP_PERMISSIONS.VIEW_REPORTS,
  "View Reports": APP_PERMISSIONS.VIEW_REPORTS,
  MANAGE_USERS: APP_PERMISSIONS.MANAGE_USERS,
  "Manage Users": APP_PERMISSIONS.MANAGE_USERS,
  MANAGE_STORES: APP_PERMISSIONS.MANAGE_STORES,
  "Manage Stores": APP_PERMISSIONS.MANAGE_STORES,
  MANAGE_SETTINGS: APP_PERMISSIONS.MANAGE_SETTINGS,
  "Manage Settings": APP_PERMISSIONS.MANAGE_SETTINGS,
};

export function normalizeRole(role: string): AppRole {
  return role.trim().toLowerCase() === APP_ROLES.OWNER
    ? APP_ROLES.OWNER
    : APP_ROLES.SHOP_USER;
}

export function normalizePermission(
  permission: string,
): AppPermission | null {
  return PERMISSION_ALIASES[permission.trim()] ?? null;
}

export function normalizePermissions(
  permissions: string[] | undefined | null,
): AppPermission[] {
  if (!Array.isArray(permissions)) return [];

  const normalized = new Set<AppPermission>();

  for (const permission of permissions) {
    if (typeof permission !== "string") continue;
    const resolved = normalizePermission(permission);
    if (resolved) {
      normalized.add(resolved);
    }
  }

  return [
    ...PERMISSION_ORDER.filter((permission) => normalized.has(permission)),
    ...(normalized.has(APP_PERMISSIONS.FULL_ACCESS)
      ? [APP_PERMISSIONS.FULL_ACCESS]
      : []),
  ];
}

export function getEffectivePermissions(input: {
  role?: string | null;
  permissions?: string[] | null;
}): AppPermission[] {
  if (normalizeRole(input.role ?? APP_ROLES.SHOP_USER) === APP_ROLES.OWNER) {
    return [APP_PERMISSIONS.FULL_ACCESS];
  }

  const normalized = normalizePermissions(input.permissions);
  return normalized.includes(APP_PERMISSIONS.FULL_ACCESS)
    ? [APP_PERMISSIONS.FULL_ACCESS]
    : normalized;
}

export function hasPermissions(
  input: {
    role?: string | null;
    permissions?: string[] | null;
  },
  requiredPermissions: AppPermission | AppPermission[] | undefined,
  mode: "all" | "any" = "all",
): boolean {
  if (!requiredPermissions) return true;

  const required = Array.isArray(requiredPermissions)
    ? requiredPermissions
    : [requiredPermissions];

  if (required.length === 0) return true;

  const effective = getEffectivePermissions(input);
  if (effective.includes(APP_PERMISSIONS.FULL_ACCESS)) {
    return true;
  }

  return mode === "all"
    ? required.every((permission) => effective.includes(permission))
    : required.some((permission) => effective.includes(permission));
}

export function buildPermissionBitmask(
  selectedPermissions: AppPermission[],
): number {
  let bitmask = 0;

  for (const permission of selectedPermissions) {
    const idx = PERMISSION_ORDER.indexOf(permission);
    if (idx < 0 || idx > 30) continue;
    bitmask |= 1 << idx;
  }

  return bitmask;
}

export function decodePermissionBitmask(
  role: string,
  perms?: number | null,
): AppPermission[] {
  if (normalizeRole(role) === APP_ROLES.OWNER) {
    return [APP_PERMISSIONS.FULL_ACCESS];
  }

  if (typeof perms !== "number" || perms <= 0) return [];

  const decoded: AppPermission[] = [];

  for (let idx = 0; idx < PERMISSION_ORDER.length; idx += 1) {
    if ((perms & (1 << idx)) !== 0) {
      decoded.push(PERMISSION_ORDER[idx]);
    }
  }

  return decoded;
}

export function formatPermissionLabel(permission: AppPermission): string {
  return PERMISSION_LABELS[permission];
}

export function getAssignablePermissions(): AppPermission[] {
  return [...PERMISSION_ORDER];
}
