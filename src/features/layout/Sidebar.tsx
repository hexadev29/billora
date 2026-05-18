import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  BookOpen,
  BarChart3,
  ShoppingCart,
  // Factory,
  // Truck,
  Store,
  FileText,
  // AlertTriangle,
  Users,
  Settings,
  Boxes,
  LogOut,
  Crown
} from "lucide-react";
import { useAuth } from "@/features/auth/context/useAuth";
import {
  APP_PERMISSIONS,
  hasPermissions,
  type AppPermission,
} from "@/shared/access";

type NavItem = {
  name: string;
  path: string;
  icon: typeof LayoutDashboard;
  permission?: AppPermission;
};

const Sidebar = () => {
  const { user, clearUser } = useAuth();

  const displayName =
    typeof user?.name === "string" && user.name.trim()
      ? user.name.trim()
      : typeof user?.email === "string" && user.email.trim()
        ? user.email.trim()
        : "User";

  const displayRole =
    typeof user?.role === "string" && user.role.trim()
      ? user.role
          .replace(/_/g, " ")
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())
      : "User";

  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
        path: "/app/dashboard",
      permission: APP_PERMISSIONS.VIEW_REPORTS,
    },
    {
      name: "Products",
      icon: Package,
        path: "/app/products",
      permission: APP_PERMISSIONS.MANAGE_PRODUCTS,
    },
    {
      name: "Stock Ledger",
      icon: BookOpen,
        path: "/app/stock-ledger",
      permission: APP_PERMISSIONS.MANAGE_STOCK,
    },
    {
      name: "Stock Summary",
      icon: BarChart3,
        path: "/app/stock-summary",
      permission: APP_PERMISSIONS.VIEW_STOCK,
    },
    {
      name: "Purchase Orders",
      icon: ShoppingCart,
        path: "/app/purchase-orders",
      permission: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
    },
        // { name: "Manufacturing", icon: Factory, path: "/app/manufacturing" },
        // { name: "Deliveries", icon: Truck, path: "/app/deliveries" },
    {
      name: "Invoices",
      icon: FileText,
        path: "/app/invoices",
      permission: APP_PERMISSIONS.CREATE_INVOICE,
    },
    {
      name: "Reports",
      icon: BarChart3,
        path: "/app/reports",
      permission: APP_PERMISSIONS.VIEW_REPORTS,
    },
        // { name: "Stock Alerts", icon: AlertTriangle, path: "/app/stock-alerts" },
    {
      name: "Stores",
      icon: Store,
        path: "/app/stores",
      permission: APP_PERMISSIONS.MANAGE_STORES,
    },
    {
      name: "Users",
      icon: Users,
        path: "/app/users",
      permission: APP_PERMISSIONS.MANAGE_USERS,
    },
    {
      name: "Settings",
      icon: Settings,
        path: "/app/settings",
      permission: APP_PERMISSIONS.MANAGE_SETTINGS,
    },
  ];

  const visibleNavItems = navItems.filter((item) => hasPermissions(user ?? {}, item.permission));

  return (
    <aside className="w-[286px] h-screen shrink-0 bg-[#0D0D0D] border-r border-white/5 flex flex-col">

      {/* Logo */}
      <div className="min-h-0 flex-1 flex flex-col">
        <div className="px-6 py-6 flex items-center gap-3">
          <div className="bg-[#202020] p-3 rounded-xl">
            <Boxes size={25} className="text-white" />
          </div>

          <div>
            <h1 className="text-[#E5E7EB] font-bold text-lg">
              StockPro
            </h1>
            <p className="text-xs font-medium text-[#969696]">
              Owner Portal
            </p>
          </div>
        </div>

        <div className="h-px bg-white/5 mb-4" />

        {/* Nav */}
        <nav className="flex-1 flex flex-col gap-1 px-3 pb-4">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3.5 my-0.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#202020] border-l-4 border border-white text-white"
                      : "text-[#969696] hover:bg-[#141414] hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile */}
      <div className="px-4 pt-3 pb-4 border-t border-white/5">
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-4 shadow-[0_10px_24px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#2b2b2b] rounded-full flex items-center justify-center text-white font-semibold text-sm">
              <Crown size={20} />
            </div>

            <div>
              <p className="text-sm text-[#E5E7EB] font-medium">
                {displayName}
              </p>
              <p className="text-xs font-medium text-[#969696]">
                {displayRole}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={clearUser}
            className="w-full flex items-center justify-center gap-2 border border-red-600/60 text-red-500 py-2 rounded-lg text-sm transition-all hover:bg-[#321318] hover:border-none"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
