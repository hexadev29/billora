import { APP_PERMISSIONS } from "@/shared/access";
import { type User } from "../types/user.types";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Ahmed Khan",
    email: "ahmed@stockpro.ae",
    role: "owner",
    isActive: true,
    permissions: [APP_PERMISSIONS.FULL_ACCESS],
    lastLogin: "2024-12-05 09:30",
  },
  {
    id: "2",
    name: "Sarah Al Maktoum",
    email: "sarah@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: [
      APP_PERMISSIONS.MANAGE_PRODUCTS,
      APP_PERMISSIONS.VIEW_PROFIT,
      APP_PERMISSIONS.MANAGE_STOCK,
    ],
    lastLogin: "2024-12-05 08:45",
  },
  {
    id: "3",
    name: "Mohammed Rashid",
    email: "mohammed@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: [APP_PERMISSIONS.CREATE_INVOICE, APP_PERMISSIONS.VIEW_STOCK],
    lastLogin: "2024-12-04 17:20",
  },
  {
    id: "4",
    name: "Fatima Al Hassan",
    email: "fatima@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: [APP_PERMISSIONS.CREATE_INVOICE],
    lastLogin: "2024-12-04 16:00",
  },
  {
    id: "5",
    name: "Omar Abdullah",
    email: "omar@stockpro.ae",
    role: "shop_user",
    isActive: false,
    permissions: [APP_PERMISSIONS.VIEW_PROFIT],
    lastLogin: "2024-11-30 10:15",
  },
];
