import type { ReactElement } from "react";
import { Suspense, lazy } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { useAuth } from "@/features";
import { OwnerLayout } from "@/layouts";
import { ProtectedRoute } from "@/services";
import { APP_PERMISSIONS, APP_ROLES, type AppPermission } from "@/shared/access";

const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const StoreSelectPage = lazy(() => import("@/features/auth/pages/StoreSelectPage"));
const AddEntryPage = lazy(() => import("@/features/stock-ledger/pages/AddEntryPage"));
const AddProductPage = lazy(() => import("@/features/products/pages/AddProductPage"));
const AddStorePage = lazy(() => import("@/features/settings/pages/AddStorePage"));
const AddUserPage = lazy(() => import("@/features/users/pages/AddUserPage"));
const CreateInvoicePage = lazy(() => import("@/features/create-invoice/pages/CreateInvoicePage"));
const CreatePurchaseOrderPage = lazy(() => import("@/features/purchase-orders/pages/CreatePurchaseOrderPage"));
const InvoiceDetailsPage = lazy(() => import("@/features/invoices/pages/InvoiceDetailsPage"));
const InvoicesPage = lazy(() => import("@/features/invoices/pages/InvoicesPage"));
const OwnerDashboard = lazy(() => import("@/features/dashboard/pages/OwnerDashboard"));
const ProductsPage = lazy(() => import("@/features/products/pages/ProductsPage"));
const PurchaseOrderDetailsPage = lazy(() => import("@/features/purchase-orders/pages/PurchaseOrderDetailsPage"));
const PurchaseOrdersPage = lazy(() => import("@/features/purchase-orders/pages/PurchaseOrdersPage"));
const ReportsPage = lazy(() => import("@/features/reports/pages/ReportsPage"));
const SettingsPage = lazy(() => import("@/features/settings/pages/SettingsPage"));
const StockLedgerPage = lazy(() => import("@/features/stock-ledger/pages/StockLedgerPage"));
const StockSummaryPage = lazy(() => import("@/features/stock-summary/pages/StockSummaryPage"));
const StoresPage = lazy(() => import("@/features/stores/pages/StoresPage"));
const UsersPage = lazy(() => import("@/features/users/pages/UsersPage"));

type OwnerRouteConfig = {
  path: string;
  element: ReactElement;
  requiredPermissions?: AppPermission | AppPermission[];
};

const ownerRoutes: OwnerRouteConfig[] = [
  {
    path: "dashboard",
    element: <OwnerDashboard />,
    requiredPermissions: APP_PERMISSIONS.VIEW_REPORTS,
  },
  {
    path: "products",
    element: <ProductsPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "products/add",
    element: <AddProductPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "products/edit/:id",
    element: <AddProductPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "stock-ledger",
    element: <StockLedgerPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STOCK,
  },
  {
    path: "stock-ledger/add",
    element: <AddEntryPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STOCK,
  },
  {
    path: "stock-summary",
    element: <StockSummaryPage />,
    requiredPermissions: APP_PERMISSIONS.VIEW_STOCK,
  },
  {
    path: "purchase-orders",
    element: <PurchaseOrdersPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  },
  {
    path: "purchase-orders/:poNumber",
    element: <PurchaseOrderDetailsPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  },
  {
    path: "purchase-orders/create",
    element: <CreatePurchaseOrderPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  },
  {
    path: "invoices",
    element: <InvoicesPage />,
    requiredPermissions: APP_PERMISSIONS.CREATE_INVOICE,
  },
  {
    path: "invoices/:invoiceNo",
    element: <InvoiceDetailsPage />,
    requiredPermissions: APP_PERMISSIONS.CREATE_INVOICE,
  },
  {
    path: "invoices/create",
    element: <CreateInvoicePage />,
    requiredPermissions: APP_PERMISSIONS.CREATE_INVOICE,
  },
  {
    path: "reports",
    element: <ReportsPage />,
    requiredPermissions: [APP_PERMISSIONS.VIEW_REPORTS, APP_PERMISSIONS.VIEW_PROFIT],
  },
  {
    path: "users",
    element: <UsersPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_USERS,
  },
  {
    path: "users/add",
    element: <AddUserPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_USERS,
  },
  {
    path: "stores",
    element: <StoresPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
  {
    path: "settings",
    element: <SettingsPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_SETTINGS,
  },
  {
    path: "settings/add-store",
    element: <AddStorePage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
  {
    path: "settings/edit-store/:storeId",
    element: <AddStorePage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
];

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center">
      <div className="rounded-2xl border border-white/5 bg-[#141414] px-6 py-4 text-sm text-white/50">
        Loading page...
      </div>
    </div>
  );
}

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <Navigate
                  to={
                    user.role?.toLowerCase() === APP_ROLES.OWNER
                      ? "/app/dashboard"
                      : "/select-store"
                  }
                  replace
                />
              ) : (
                <LoginPage />
              )
            }
          />
          <Route path="/select-store" element={<StoreSelectPage />} />
          <Route
            path="/app"
            element={
              <ProtectedRoute allowedRole={APP_ROLES.OWNER}>
                <OwnerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            {ownerRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <ProtectedRoute
                    allowedRole={APP_ROLES.OWNER}
                    requiredPermissions={route.requiredPermissions}
                  >
                    {route.element}
                  </ProtectedRoute>
                }
              />
            ))}
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
