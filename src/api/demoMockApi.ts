import { AxiosError } from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

const AUTH_USER_STORAGE_KEY = "billora_auth_user";
const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";
const DEMO_DB_STORAGE_KEY = "billora_demo_db_v1";
const DEMO_ACCOUNT_EMAIL = "demo@billora.app";
const DEMO_ACCOUNT_PASSWORD = "Demo@123";
const DEMO_ACCOUNT_OTP = "123456";
const DEMO_ACCESS_TOKEN = "mock-access-token";

type DemoProduct = {
  id: string;
  productCode: string;
  name: string;
  category: string;
  costPrice: number;
  openingStock: number;
  reorderLevel: number;
  unit: string;
  status: "ACTIVE" | "INACTIVE";
};

type DemoStockLedgerEntry = {
  id: string;
  date: string;
  productCode: string;
  productName: string;
  movementType: "stock_in" | "stock_out" | "transfer";
  quantity: number;
  reference: string;
  store: string;
};

type DemoPurchaseOrderLine = {
  id: string;
  productCode: string;
  productName: string;
  quantity: number;
  unitCost: number;
};

type DemoPurchaseOrder = {
  id: string;
  poNumber: string;
  status: string;
  supplier: string;
  createdDate: string;
  expectedDate: string | null;
  paymentTerms: string | null;
  note: string | null;
  shippingFee: number;
  vatRate: number;
  subtotal: number;
  vatTotal: number;
  total: number;
  store: {
    id: string;
    name: string;
    code: string;
  } | null;
  lines: DemoPurchaseOrderLine[];
};

type DemoInvoiceLine = {
  id: string;
  sku: string | null;
  description: string;
  quantity: number;
  unitPrice: number;
  discountRate: number;
  taxRate: number;
};

type DemoInvoice = {
  invoiceNo: string;
  status: string;
  currency: string;
  issueDate: string;
  dueDate: string | null;
  paymentTerms: string | null;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string | null;
  customerTRN: string | null;
  billingAddress: string | null;
  notes: string | null;
  internalNotes: string | null;
  shippingFee: number;
  invoiceDiscountRate: number;
  subtotal: number;
  lineDiscountTotal: number;
  invoiceDiscount: number;
  taxTotal: number;
  total: number;
  store: {
    id: string;
    name: string;
    code: string;
  } | null;
  lines: DemoInvoiceLine[];
};

type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "SHOP_USER";
  status: "Active" | "Inactive";
  active: boolean;
  perms: number;
  lastLoginAt: string | null;
};

type DemoStore = {
  id: string;
  name: string;
  code: string;
  type: string;
  status: string;
  currency: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  poBox: string;
  mapsLink: string;
  storePhone: string;
  storeEmail: string;
  managerName: string;
  managerPhone: string;
  openingTime: string;
  closingTime: string;
  workingDays: string;
  vatRegistered: boolean;
  vatNumber: string;
  notes: string;
};

type DemoSettings = {
  companyName: string;
  phoneNumber: string;
  address: string;
  logoFileName?: string | null;
  currency: string;
  productCodePrefix: string;
  invoiceFormat: string;
  purchaseOrderFormat: string;
  vatNumber: string;
  autoBackupEnabled: boolean;
  backupFrequency: string;
  retentionPeriod: string;
  lastBackupAt?: string | null;
  lastBackupSizeMb?: number | null;
};

type DemoStoreUserAssignment = {
  storeId: string;
  userId: string;
  role: string;
};

type DemoDb = {
  products: DemoProduct[];
  stockLedger: DemoStockLedgerEntry[];
  purchaseOrders: DemoPurchaseOrder[];
  invoices: DemoInvoice[];
  users: DemoUser[];
  stores: DemoStore[];
  settings: DemoSettings;
  storeUsers: DemoStoreUserAssignment[];
};

function nowIso() {
  return new Date().toISOString();
}

function isoDate(daysOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().slice(0, 10);
}

function safeNumber(value: unknown, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function toLower(value: unknown) {
  return String(value ?? "").trim().toLowerCase();
}

function normalizePath(url: string | undefined): string {
  if (!url) return "/";

  let pathname = url;

  if (/^https?:\/\//i.test(url)) {
    try {
      pathname = new URL(url).pathname;
    } catch {
      pathname = url;
    }
  }

  if (!pathname.startsWith("/")) {
    pathname = `/${pathname}`;
  }

  pathname = pathname.replace(/^\/api\/v1/, "");
  return pathname || "/";
}

function parseBody(data: unknown): Record<string, unknown> {
  if (!data) return {};

  if (typeof FormData !== "undefined" && data instanceof FormData) {
    const result: Record<string, unknown> = {};
    for (const [key, value] of data.entries()) {
      result[key] = value;
    }
    return result;
  }

  if (typeof data === "string") {
    try {
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === "object") {
        return parsed as Record<string, unknown>;
      }
      return {};
    } catch {
      return {};
    }
  }

  if (typeof data === "object") {
    return data as Record<string, unknown>;
  }

  return {};
}

function createDemoSeed(): DemoDb {
  const products: DemoProduct[] = [
    {
      id: "prod-1",
      productCode: "C/100001",
      name: "Arabica Coffee Beans 1kg",
      category: "Beverages",
      costPrice: 58,
      openingStock: 6,
      reorderLevel: 12,
      unit: "pcs",
      status: "ACTIVE",
    },
    {
      id: "prod-2",
      productCode: "C/100002",
      name: "Paper Cups 12oz",
      category: "Packaging",
      costPrice: 0.42,
      openingStock: 40,
      reorderLevel: 80,
      unit: "pcs",
      status: "ACTIVE",
    },
    {
      id: "prod-3",
      productCode: "C/100003",
      name: "Brown Sugar Sachets",
      category: "Ingredients",
      costPrice: 0.15,
      openingStock: 18,
      reorderLevel: 30,
      unit: "pcs",
      status: "ACTIVE",
    },
    {
      id: "prod-4",
      productCode: "C/100004",
      name: "Milk 1L",
      category: "Dairy",
      costPrice: 4.75,
      openingStock: 52,
      reorderLevel: 20,
      unit: "pcs",
      status: "ACTIVE",
    },
    {
      id: "prod-5",
      productCode: "C/100005",
      name: "Chocolate Syrup",
      category: "Ingredients",
      costPrice: 11.5,
      openingStock: 22,
      reorderLevel: 10,
      unit: "pcs",
      status: "ACTIVE",
    },
  ];

  const stores: DemoStore[] = [
    {
      id: "store-1",
      name: "Downtown Branch",
      code: "DT01",
      type: "main",
      status: "active",
      currency: "AED",
      addressLine1: "Sheikh Zayed Road",
      addressLine2: "Business Bay",
      city: "Dubai",
      country: "UAE",
      poBox: "12345",
      mapsLink: "",
      storePhone: "+971500000001",
      storeEmail: "downtown@billora.app",
      managerName: "Layla Hassan",
      managerPhone: "+971500000101",
      openingTime: "08:00",
      closingTime: "22:00",
      workingDays: "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
      vatRegistered: true,
      vatNumber: "100000000100003",
      notes: "Primary flagship branch",
    },
    {
      id: "store-2",
      name: "Marina Branch",
      code: "MR02",
      type: "branch",
      status: "active",
      currency: "AED",
      addressLine1: "Dubai Marina Walk",
      addressLine2: "Marina Gate",
      city: "Dubai",
      country: "UAE",
      poBox: "22345",
      mapsLink: "",
      storePhone: "+971500000002",
      storeEmail: "marina@billora.app",
      managerName: "Omar Saeed",
      managerPhone: "+971500000102",
      openingTime: "09:00",
      closingTime: "23:00",
      workingDays: "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
      vatRegistered: true,
      vatNumber: "100000000200003",
      notes: "High footfall evening branch",
    },
    {
      id: "store-3",
      name: "Airport Kiosk",
      code: "AP03",
      type: "kiosk",
      status: "active",
      currency: "AED",
      addressLine1: "Terminal 1 Departures",
      addressLine2: "DXB Airport",
      city: "Dubai",
      country: "UAE",
      poBox: "32345",
      mapsLink: "",
      storePhone: "+971500000003",
      storeEmail: "airport@billora.app",
      managerName: "Mina Joseph",
      managerPhone: "+971500000103",
      openingTime: "00:00",
      closingTime: "23:59",
      workingDays: "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
      vatRegistered: true,
      vatNumber: "100000000300003",
      notes: "24/7 kiosk format",
    },
  ];

  const users: DemoUser[] = [
    {
      id: "user-owner-1",
      name: "Billora Demo Owner",
      email: DEMO_ACCOUNT_EMAIL,
      role: "OWNER",
      status: "Active",
      active: true,
      perms: 0,
      lastLoginAt: nowIso(),
    },
    {
      id: "user-shop-1",
      name: "Sara Ali",
      email: "sara@billora.app",
      role: "SHOP_USER",
      status: "Active",
      active: true,
      perms: 413,
      lastLoginAt: nowIso(),
    },
    {
      id: "user-shop-2",
      name: "Rohan Mehta",
      email: "rohan@billora.app",
      role: "SHOP_USER",
      status: "Inactive",
      active: false,
      perms: 289,
      lastLoginAt: null,
    },
  ];

  const purchaseOrders: DemoPurchaseOrder[] = [
    {
      id: "po-1",
      poNumber: "PO-2026-101",
      status: "pending",
      supplier: "Noor Trading LLC",
      createdDate: isoDate(-3),
      expectedDate: isoDate(2),
      paymentTerms: "Net 14",
      note: "Urgent replenishment",
      shippingFee: 45,
      vatRate: 5,
      subtotal: 1540,
      vatTotal: 77,
      total: 1662,
      store: { id: "store-1", name: "Downtown Branch", code: "DT01" },
      lines: [
        {
          id: "pol-1",
          productCode: "C/100001",
          productName: "Arabica Coffee Beans 1kg",
          quantity: 20,
          unitCost: 58,
        },
        {
          id: "pol-2",
          productCode: "C/100005",
          productName: "Chocolate Syrup",
          quantity: 20,
          unitCost: 11.5,
        },
      ],
    },
    {
      id: "po-2",
      poNumber: "PO-2026-102",
      status: "received",
      supplier: "Falcon Retail Supplies",
      createdDate: isoDate(-7),
      expectedDate: isoDate(-2),
      paymentTerms: "Net 7",
      note: "",
      shippingFee: 35,
      vatRate: 5,
      subtotal: 760,
      vatTotal: 38,
      total: 833,
      store: { id: "store-2", name: "Marina Branch", code: "MR02" },
      lines: [
        {
          id: "pol-3",
          productCode: "C/100002",
          productName: "Paper Cups 12oz",
          quantity: 800,
          unitCost: 0.42,
        },
        {
          id: "pol-4",
          productCode: "C/100003",
          productName: "Brown Sugar Sachets",
          quantity: 2800,
          unitCost: 0.15,
        },
      ],
    },
  ];

  const invoices: DemoInvoice[] = [
    {
      invoiceNo: "INV-2026-301",
      status: "paid",
      currency: "AED",
      issueDate: isoDate(0),
      dueDate: isoDate(7),
      paymentTerms: "Net 7",
      customerName: "Noor Trading LLC",
      customerEmail: "accounts@noortrading.ae",
      customerPhone: "+971500011111",
      customerTRN: "100123456700003",
      billingAddress: "Business Bay, Dubai",
      notes: "Thank you for your business.",
      internalNotes: "Priority account",
      shippingFee: 20,
      invoiceDiscountRate: 2,
      subtotal: 1320,
      lineDiscountTotal: 24,
      invoiceDiscount: 25.92,
      taxTotal: 64.8,
      total: 1378.88,
      store: { id: "store-1", name: "Downtown Branch", code: "DT01" },
      lines: [
        {
          id: "invl-1",
          sku: "C/100001",
          description: "Arabica Coffee Beans 1kg",
          quantity: 12,
          unitPrice: 85,
          discountRate: 0,
          taxRate: 5,
        },
        {
          id: "invl-2",
          sku: "C/100005",
          description: "Chocolate Syrup",
          quantity: 20,
          unitPrice: 15,
          discountRate: 8,
          taxRate: 5,
        },
      ],
    },
    {
      invoiceNo: "INV-2026-302",
      status: "pending",
      currency: "AED",
      issueDate: isoDate(-1),
      dueDate: isoDate(10),
      paymentTerms: "Net 14",
      customerName: "Falcon Retail",
      customerEmail: "finance@falconretail.ae",
      customerPhone: "+971500022222",
      customerTRN: "100987654300003",
      billingAddress: "JLT, Dubai",
      notes: "",
      internalNotes: "Follow up in 3 days",
      shippingFee: 12,
      invoiceDiscountRate: 0,
      subtotal: 860,
      lineDiscountTotal: 0,
      invoiceDiscount: 0,
      taxTotal: 43,
      total: 915,
      store: { id: "store-2", name: "Marina Branch", code: "MR02" },
      lines: [
        {
          id: "invl-3",
          sku: "C/100004",
          description: "Milk 1L",
          quantity: 80,
          unitPrice: 9.5,
          discountRate: 0,
          taxRate: 5,
        },
        {
          id: "invl-4",
          sku: "C/100002",
          description: "Paper Cups 12oz",
          quantity: 250,
          unitPrice: 0.4,
          discountRate: 0,
          taxRate: 5,
        },
      ],
    },
    {
      invoiceNo: "INV-2026-303",
      status: "overdue",
      currency: "AED",
      issueDate: isoDate(-5),
      dueDate: isoDate(-1),
      paymentTerms: "Net 3",
      customerName: "Gulf Supplies",
      customerEmail: "payables@gulfsupplies.ae",
      customerPhone: "+971500033333",
      customerTRN: "100654321900003",
      billingAddress: "Sharjah Industrial Area",
      notes: "",
      internalNotes: "Escalate if unpaid in 2 days",
      shippingFee: 18,
      invoiceDiscountRate: 1,
      subtotal: 1480,
      lineDiscountTotal: 30,
      invoiceDiscount: 14.5,
      taxTotal: 72.5,
      total: 1526,
      store: { id: "store-3", name: "Airport Kiosk", code: "AP03" },
      lines: [
        {
          id: "invl-5",
          sku: "C/100001",
          description: "Arabica Coffee Beans 1kg",
          quantity: 10,
          unitPrice: 88,
          discountRate: 0,
          taxRate: 5,
        },
        {
          id: "invl-6",
          sku: "C/100003",
          description: "Brown Sugar Sachets",
          quantity: 4000,
          unitPrice: 0.15,
          discountRate: 5,
          taxRate: 5,
        },
      ],
    },
  ];

  const stockLedger: DemoStockLedgerEntry[] = [
    {
      id: "sl-1",
      date: isoDate(-2),
      productCode: "C/100001",
      productName: "Arabica Coffee Beans 1kg",
      movementType: "stock_in",
      quantity: 30,
      reference: "PO-2026-101",
      store: "Downtown Branch",
    },
    {
      id: "sl-2",
      date: isoDate(-1),
      productCode: "C/100002",
      productName: "Paper Cups 12oz",
      movementType: "stock_out",
      quantity: 120,
      reference: "INV-2026-302",
      store: "Marina Branch",
    },
    {
      id: "sl-3",
      date: isoDate(0),
      productCode: "C/100003",
      productName: "Brown Sugar Sachets",
      movementType: "transfer",
      quantity: 250,
      reference: "TR-2026-044",
      store: "Downtown -> Marina",
    },
  ];

  const settings: DemoSettings = {
    companyName: "Billora Demo LLC",
    phoneNumber: "+971 4 555 0000",
    address: "Sheikh Zayed Road, Dubai, UAE",
    logoFileName: null,
    currency: "AED",
    productCodePrefix: "C/",
    invoiceFormat: "INV-{YYYY}-{###}",
    purchaseOrderFormat: "PO-{YYYY}-{###}",
    vatNumber: "100000000000003",
    autoBackupEnabled: true,
    backupFrequency: "daily",
    retentionPeriod: "30_days",
    lastBackupAt: nowIso(),
    lastBackupSizeMb: 1.42,
  };

  const storeUsers: DemoStoreUserAssignment[] = [
    { storeId: "store-1", userId: "user-shop-1", role: "Manager" },
    { storeId: "store-2", userId: "user-shop-2", role: "Sales Staff" },
  ];

  return {
    products,
    stockLedger,
    purchaseOrders,
    invoices,
    users,
    stores,
    settings,
    storeUsers,
  };
}

function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function isDemoUser(user: Record<string, unknown> | null) {
  const email = typeof user?.email === "string" ? user.email.trim().toLowerCase() : "";
  return email === DEMO_ACCOUNT_EMAIL;
}

function isDemoSession() {
  if (typeof localStorage === "undefined") return false;
  const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  if (token === DEMO_ACCESS_TOKEN) {
    return true;
  }

  return isDemoUser(readStoredUser());
}

function shouldMockAuthRequest(path: string, body: Record<string, unknown>) {
  if (path === "/auth/login") {
    return toLower(body.email) === DEMO_ACCOUNT_EMAIL;
  }

  if (path === "/auth/verify-otp") {
    return toLower(body.email) === DEMO_ACCOUNT_EMAIL;
  }

  if (path === "/auth/me" || path === "/auth/select-store") {
    return true;
  }

  return false;
}

function shouldUseDemoMock(config: AxiosRequestConfig) {
  const path = normalizePath(config.url);
  const body = parseBody(config.data);

  if (isDemoSession()) {
    return true;
  }

  if (path.startsWith("/auth/")) {
    return shouldMockAuthRequest(path, body);
  }

  return false;
}

function readDb(): DemoDb {
  try {
    const raw = localStorage.getItem(DEMO_DB_STORAGE_KEY);
    if (!raw) {
      const seed = createDemoSeed();
      localStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }

    const parsed = JSON.parse(raw) as DemoDb;
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid demo DB");
    }

    return parsed;
  } catch {
    const seed = createDemoSeed();
    localStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function writeDb(db: DemoDb) {
  localStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(db));
}

function createResponse<T>(
  config: InternalAxiosRequestConfig,
  data: T,
  status = 200,
): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: status >= 200 && status < 300 ? "OK" : "Error",
    headers: {},
    config,
    request: { mocked: true },
  };
}

function throwApiError(
  config: InternalAxiosRequestConfig,
  status: number,
  message: string,
): never {
  const response = createResponse(config, { message }, status);
  throw new AxiosError(message, String(status), config, undefined, response);
}

function money(value: number) {
  return `AED ${value.toLocaleString("en-AE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parsePage(params: Record<string, unknown>) {
  const page = Math.max(0, Math.floor(safeNumber(params.page, 0)));
  const size = Math.max(1, Math.floor(safeNumber(params.size, 100)));
  return { page, size };
}

function paginate<T>(items: T[], page: number, size: number) {
  const start = page * size;
  return items.slice(start, start + size);
}

function parseProductKey(path: string) {
  const match = path.match(/^\/products\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function parseInvoiceKey(path: string) {
  const match = path.match(/^\/invoices\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function parsePurchaseOrderKey(path: string) {
  const match = path.match(/^\/purchase-orders\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function parseStoreKey(path: string) {
  const match = path.match(/^\/stores\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function parseStoreUserKey(path: string) {
  const match = path.match(/^\/stores\/([^/]+)\/users$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function findProduct(db: DemoDb, key: string) {
  const normalized = key.trim().toUpperCase();
  return db.products.find(
    (product) =>
      product.id === key || product.productCode.toUpperCase() === normalized,
  );
}

function computeInvoiceTotals(lines: DemoInvoiceLine[], shippingFee: number, invoiceDiscountRate: number) {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const lineDiscountTotal = lines.reduce(
    (sum, line) => sum + ((line.quantity * line.unitPrice) * line.discountRate) / 100,
    0,
  );
  const taxableBase = Math.max(0, subtotal - lineDiscountTotal);
  const invoiceDiscount = (taxableBase * invoiceDiscountRate) / 100;
  const taxTotal = lines.reduce((sum, line) => {
    const lineSubtotal = line.quantity * line.unitPrice;
    const lineDiscount = (lineSubtotal * line.discountRate) / 100;
    const lineTaxable = Math.max(0, lineSubtotal - lineDiscount);
    return sum + (lineTaxable * line.taxRate) / 100;
  }, 0);
  const total = Math.max(0, taxableBase - invoiceDiscount) + taxTotal + shippingFee;

  return {
    subtotal,
    lineDiscountTotal,
    invoiceDiscount,
    taxTotal,
    total,
  };
}

function computePurchaseOrderTotals(lines: DemoPurchaseOrderLine[], shippingFee: number, vatRate: number) {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitCost, 0);
  const vatTotal = (subtotal * vatRate) / 100;
  const total = subtotal + vatTotal + shippingFee;
  return { subtotal, vatTotal, total };
}

function buildDashboardSummary(db: DemoDb) {
  const today = isoDate(0);
  const todayInvoices = db.invoices.filter((invoice) => invoice.issueDate === today);
  const todaySales = todayInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const todayProfit = todaySales * 0.26;
  const lowStockProducts = db.products.filter(
    (product) => product.openingStock <= product.reorderLevel,
  );
  const pendingDeliveries = db.purchaseOrders.filter((po) => toLower(po.status) !== "received").length;

  const last7Days = Array.from({ length: 7 }).map((_, index) => {
    const dayOffset = index - 6;
    const date = isoDate(dayOffset);
    const dayLabel = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
    });
    const daySales = db.invoices
      .filter((invoice) => invoice.issueDate === date)
      .reduce((sum, invoice) => sum + invoice.total, 0);
    const dayProfit = daySales * 0.26;
    return { name: dayLabel, sales: Math.round(daySales), profit: Math.round(dayProfit) };
  });

  const maxSales = Math.max(...last7Days.map((item) => item.sales), 1000);
  const step = Math.ceil(maxSales / 5 / 1000) * 1000;
  const chartYAxisTicks = [0, step, step * 2, step * 3, step * 4, step * 5];

  const storeSalesMap = new Map<string, { sales: number; orders: number }>();
  for (const invoice of db.invoices) {
    const key = invoice.store?.name ?? "Unknown Store";
    const current = storeSalesMap.get(key) ?? { sales: 0, orders: 0 };
    current.sales += invoice.total;
    current.orders += 1;
    storeSalesMap.set(key, current);
  }

  const stores = [...storeSalesMap.entries()]
    .map(([name, value]) => ({
      name,
      sales: money(value.sales),
      orders: value.orders,
      growth: Number((4 + Math.random() * 9).toFixed(1)),
    }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 5);

  const recentInvoices = [...db.invoices]
    .sort((left, right) => right.issueDate.localeCompare(left.issueDate))
    .slice(0, 5)
    .map((invoice) => ({
      name: invoice.customerName,
      id: invoice.invoiceNo,
      date: invoice.issueDate,
      amount: money(invoice.total),
      status: toLower(invoice.status) === "paid"
        ? "paid"
        : toLower(invoice.status) === "overdue"
          ? "overdue"
          : "pending",
    }));

  return {
    kpis: [
      { title: "Total Sales Today", value: money(todaySales), change: "9.6%", positive: true },
      { title: "Total Profit Today", value: money(todayProfit), change: "6.4%", positive: true },
      { title: "Low Stock Count", value: `${lowStockProducts.length} Items`, change: "2.1%", positive: false },
      { title: "Pending Deliveries", value: `${pendingDeliveries} Orders` },
    ],
    lowStockItems: lowStockProducts.slice(0, 6).map((product) => ({
      name: product.name,
      sku: product.productCode,
      units: product.openingStock,
      min: product.reorderLevel,
    })),
    stores,
    recentInvoices,
    chartData: last7Days,
    chartYAxisTicks,
  };
}

function buildReportsSummary(db: DemoDb) {
  const salesOverviewData = Array.from({ length: 7 }).map((_, index) => {
    const offset = index - 6;
    const date = isoDate(offset);
    const name = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { weekday: "short" });
    const sales = db.invoices
      .filter((invoice) => invoice.issueDate === date)
      .reduce((sum, invoice) => sum + invoice.total, 0);
    return { name, sales: Math.round(sales) };
  });

  const maxSales = Math.max(...salesOverviewData.map((item) => item.sales), 1000);
  const yStep = Math.ceil(maxSales / 4 / 1000) * 1000;
  const salesOverviewYTicks = [0, yStep, yStep * 2, yStep * 3, yStep * 4];

  const profitTrendsData = [
    { month: "Jan", profit: 18000 },
    { month: "Feb", profit: 21200 },
    { month: "Mar", profit: 19850 },
    { month: "Apr", profit: 24300 },
    { month: "May", profit: 26100 },
    { month: "Jun", profit: 27400 },
  ];

  const storeSales = new Map<string, number>();
  for (const invoice of db.invoices) {
    const storeName = invoice.store?.name ?? "Unknown";
    storeSales.set(storeName, (storeSales.get(storeName) ?? 0) + invoice.total);
  }

  const storePerformanceData = [...storeSales.entries()].map(([name, value]) => ({
    name,
    value: Math.round(value),
  }));

  const skuVolume = new Map<string, number>();
  for (const invoice of db.invoices) {
    for (const line of invoice.lines) {
      const key = line.description;
      skuVolume.set(key, (skuVolume.get(key) ?? 0) + line.quantity);
    }
  }

  const topSellingProducts = [...skuVolume.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  return {
    salesOverviewData,
    salesOverviewYTicks,
    profitTrendsData,
    storePerformanceData,
    topSellingProducts,
  };
}

async function handleDemoRequest(config: InternalAxiosRequestConfig) {
  const method = (config.method ?? "get").toLowerCase();
  const path = normalizePath(config.url);
  const params = (config.params ?? {}) as Record<string, unknown>;
  const body = parseBody(config.data);
  const db = readDb();

  if (path === "/auth/login" && method === "post") {
    const email = toLower(body.email);
    const password = String(body.password ?? "");

    if (email === DEMO_ACCOUNT_EMAIL && password === DEMO_ACCOUNT_PASSWORD) {
      return createResponse(config, {
        success: true,
        email: DEMO_ACCOUNT_EMAIL,
        message: "OTP sent.",
      });
    }

    throwApiError(config, 401, "Invalid credentials.");
  }

  if (path === "/auth/verify-otp" && method === "post") {
    const email = toLower(body.email);
    const otp = String(body.otp ?? "");

    if (email === DEMO_ACCOUNT_EMAIL && otp === DEMO_ACCOUNT_OTP) {
      return createResponse(config, {
        success: true,
        accessToken: DEMO_ACCESS_TOKEN,
      });
    }

    throwApiError(config, 401, "Invalid OTP.");
  }

  if (path === "/auth/me" && method === "get") {
    const selectedRaw = localStorage.getItem("billora_selected_store");
    let selectedStoreId: string | undefined;
    if (selectedRaw) {
      try {
        const selected = JSON.parse(selectedRaw) as { storeId?: unknown };
        selectedStoreId = typeof selected.storeId === "string" ? selected.storeId : undefined;
      } catch {
        selectedStoreId = undefined;
      }
    }

    return createResponse(config, {
      userId: "user-owner-1",
      name: "Billora Demo Owner",
      email: DEMO_ACCOUNT_EMAIL,
      role: "OWNER",
      perms: 0,
      storeId: selectedStoreId,
    });
  }

  if (path === "/auth/select-store" && method === "post") {
    const storeId = String(body.storeId ?? "").trim();
    const store = db.stores.find((item) => item.id === storeId);
    if (!store) {
      throwApiError(config, 404, "Store not found.");
    }

    return createResponse(config, {
      success: true,
      accessToken: DEMO_ACCESS_TOKEN,
      message: "Store selected",
    });
  }

  if (path === "/dashboard/summary" && method === "get") {
    return createResponse(config, buildDashboardSummary(db));
  }

  if (path === "/reports/summary" && method === "get") {
    return createResponse(config, buildReportsSummary(db));
  }

  if (path === "/products" && method === "get") {
    const q = toLower(params.q);
    const { page, size } = parsePage(params);

    const filtered = db.products.filter((product) => {
      if (!q) return true;
      return (
        product.productCode.toLowerCase().includes(q)
        || product.name.toLowerCase().includes(q)
        || product.category.toLowerCase().includes(q)
      );
    });

    return createResponse(config, {
      content: paginate(filtered, page, size),
      totalElements: filtered.length,
    });
  }

  if (path === "/products" && method === "post") {
    const productCode = String(body.productCode ?? "").trim();
    if (!productCode) {
      throwApiError(config, 400, "Product code is required.");
    }

    if (db.products.some((product) => product.productCode.toUpperCase() === productCode.toUpperCase())) {
      throwApiError(config, 409, "Product code already exists.");
    }

    const next: DemoProduct = {
      id: `prod-${Date.now()}`,
      productCode,
      name: String(body.name ?? "Unnamed Product").trim(),
      category: String(body.category ?? "General").trim(),
      costPrice: safeNumber(body.costPrice, 0),
      openingStock: Math.max(0, Math.floor(safeNumber(body.openingStock, 0))),
      reorderLevel: Math.max(0, Math.floor(safeNumber(body.reorderLevel, 0))),
      unit: String(body.unit ?? "pcs").trim() || "pcs",
      status: toLower(body.status) === "inactive" ? "INACTIVE" : "ACTIVE",
    };

    db.products.unshift(next);
    writeDb(db);
    return createResponse(config, next, 201);
  }

  const productKey = parseProductKey(path);
  if (productKey && method === "get") {
    const product = findProduct(db, productKey);
    if (!product) {
      throwApiError(config, 404, "Product not found.");
    }
    return createResponse(config, product);
  }

  if (productKey && method === "put") {
    const product = findProduct(db, productKey);
    if (!product) {
      throwApiError(config, 404, "Product not found.");
    }

    product.name = String(body.name ?? product.name).trim() || product.name;
    product.category = String(body.category ?? product.category).trim() || product.category;
    product.costPrice = safeNumber(body.costPrice, product.costPrice);
    product.reorderLevel = Math.max(0, Math.floor(safeNumber(body.reorderLevel, product.reorderLevel)));
    product.unit = String(body.unit ?? product.unit).trim() || product.unit;
    product.status = toLower(body.status) === "inactive" ? "INACTIVE" : "ACTIVE";

    writeDb(db);
    return createResponse(config, product);
  }

  if (productKey && method === "delete") {
    const before = db.products.length;
    db.products = db.products.filter((product) => {
      if (product.id === productKey) return false;
      return product.productCode.toUpperCase() !== productKey.toUpperCase();
    });

    if (db.products.length === before) {
      throwApiError(config, 404, "Product not found.");
    }

    writeDb(db);
    return createResponse(config, { success: true });
  }

  if (path === "/stock-ledger" && method === "get") {
    const q = toLower(params.q);
    const movementType = toLower(params.movementType);
    const from = String(params.from ?? "").trim();
    const to = String(params.to ?? "").trim();
    const { page, size } = parsePage(params);

    const filtered = db.stockLedger.filter((entry) => {
      if (movementType && entry.movementType !== movementType) return false;
      if (from && entry.date < from) return false;
      if (to && entry.date > to) return false;
      if (!q) return true;
      return (
        entry.productCode.toLowerCase().includes(q)
        || entry.productName.toLowerCase().includes(q)
        || entry.reference.toLowerCase().includes(q)
        || entry.store.toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered].sort((left, right) => right.date.localeCompare(left.date));
    return createResponse(config, {
      content: paginate(sorted, page, size),
      totalElements: sorted.length,
    });
  }

  if (path === "/stock-ledger/entries" && method === "post") {
    const movementType = toLower(body.movementType) as DemoStockLedgerEntry["movementType"];
    const date = String(body.date ?? isoDate(0)).slice(0, 10);
    const reference = String(body.reference ?? `REF-${Date.now()}`).trim();
    const store = String(body.store ?? body.fromStore ?? "Main Store").trim();
    const lines = Array.isArray(body.lines) ? body.lines : [];

    for (const line of lines) {
      if (!line || typeof line !== "object") continue;
      const row = line as Record<string, unknown>;
      const code = String(row.productCode ?? "").trim();
      const qty = Math.max(0, safeNumber(row.quantity, 0));
      if (!code || qty <= 0) continue;

      const product = findProduct(db, code);
      const productName = product?.name ?? code;

      db.stockLedger.unshift({
        id: `sl-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        date,
        productCode: code,
        productName,
        movementType: movementType || "stock_in",
        quantity: qty,
        reference,
        store,
      });

      if (product) {
        if (movementType === "stock_out") {
          product.openingStock = Math.max(0, product.openingStock - qty);
        } else if (movementType === "stock_in") {
          product.openingStock += qty;
        }
      }
    }

    writeDb(db);
    return createResponse(config, { success: true }, 201);
  }

  if (path === "/purchase-orders" && method === "get") {
    const q = toLower(params.q);
    const { page, size } = parsePage(params);

    const filtered = db.purchaseOrders.filter((po) => {
      if (!q) return true;
      return po.poNumber.toLowerCase().includes(q) || po.supplier.toLowerCase().includes(q);
    });

    const sorted = [...filtered].sort((left, right) => right.createdDate.localeCompare(left.createdDate));

    return createResponse(config, {
      content: paginate(sorted, page, size).map((po) => ({
        id: po.id,
        poNumber: po.poNumber,
        supplier: po.supplier,
        expectedDate: po.expectedDate,
        total: po.total,
        status: po.status,
        lines: po.lines.map((line) => ({ productName: line.productName, quantity: line.quantity })),
      })),
      totalElements: sorted.length,
    });
  }

  if (path === "/purchase-orders" && method === "post") {
    const poNumber = String(body.poNumber ?? "").trim();
    if (!poNumber) {
      throwApiError(config, 400, "PO number is required.");
    }

    if (db.purchaseOrders.some((po) => po.poNumber.toUpperCase() === poNumber.toUpperCase())) {
      throwApiError(config, 409, "PO number already exists.");
    }

    const linesRaw = Array.isArray(body.lines) ? body.lines : [];
    const lines: DemoPurchaseOrderLine[] = linesRaw
      .filter((line) => line && typeof line === "object")
      .map((line, idx) => {
        const row = line as Record<string, unknown>;
        return {
          id: `pol-${Date.now()}-${idx}`,
          productCode: String(row.productCode ?? "").trim(),
          productName: String(row.productName ?? row.productCode ?? "").trim(),
          quantity: Math.max(0, safeNumber(row.quantity, 0)),
          unitCost: Math.max(0, safeNumber(row.unitCost, 0)),
        };
      })
      .filter((line) => line.productCode && line.quantity > 0);

    const shippingFee = Math.max(0, safeNumber(body.shippingFee, 0));
    const vatRate = Math.max(0, safeNumber(body.vatRate, 0));
    const totals = computePurchaseOrderTotals(lines, shippingFee, vatRate);

    const store = db.stores[0]
      ? { id: db.stores[0].id, name: db.stores[0].name, code: db.stores[0].code }
      : null;

    const next: DemoPurchaseOrder = {
      id: `po-${Date.now()}`,
      poNumber,
      status: String(body.status ?? "pending"),
      supplier: String(body.supplier ?? "Unknown Supplier").trim(),
      createdDate: String(body.createdDate ?? isoDate(0)).slice(0, 10),
      expectedDate: body.expectedDate ? String(body.expectedDate).slice(0, 10) : null,
      paymentTerms: body.paymentTerms ? String(body.paymentTerms) : null,
      note: body.note ? String(body.note) : null,
      shippingFee,
      vatRate,
      subtotal: totals.subtotal,
      vatTotal: totals.vatTotal,
      total: totals.total,
      store,
      lines,
    };

    db.purchaseOrders.unshift(next);
    writeDb(db);
    return createResponse(config, next, 201);
  }

  const poKey = parsePurchaseOrderKey(path);
  if (poKey && method === "get") {
    const po = db.purchaseOrders.find((item) => item.poNumber === poKey);
    if (!po) {
      throwApiError(config, 404, "Purchase order not found.");
    }

    return createResponse(config, po);
  }

  if (poKey && method === "put") {
    const po = db.purchaseOrders.find((item) => item.poNumber === poKey);
    if (!po) {
      throwApiError(config, 404, "Purchase order not found.");
    }

    po.status = String(body.status ?? po.status);
    po.supplier = String(body.supplier ?? po.supplier).trim() || po.supplier;
    po.createdDate = String(body.createdDate ?? po.createdDate).slice(0, 10);
    po.expectedDate = body.expectedDate ? String(body.expectedDate).slice(0, 10) : null;
    po.paymentTerms = body.paymentTerms ? String(body.paymentTerms) : null;
    po.note = body.note ? String(body.note) : null;
    po.shippingFee = Math.max(0, safeNumber(body.shippingFee, po.shippingFee));
    po.vatRate = Math.max(0, safeNumber(body.vatRate, po.vatRate));

    if (Array.isArray(body.lines)) {
      po.lines = body.lines
        .filter((line) => line && typeof line === "object")
        .map((line, idx) => {
          const row = line as Record<string, unknown>;
          return {
            id: `pol-${Date.now()}-${idx}`,
            productCode: String(row.productCode ?? "").trim(),
            productName: String(row.productName ?? row.productCode ?? "").trim(),
            quantity: Math.max(0, safeNumber(row.quantity, 0)),
            unitCost: Math.max(0, safeNumber(row.unitCost, 0)),
          };
        })
        .filter((line) => line.productCode && line.quantity > 0);
    }

    const totals = computePurchaseOrderTotals(po.lines, po.shippingFee, po.vatRate);
    po.subtotal = totals.subtotal;
    po.vatTotal = totals.vatTotal;
    po.total = totals.total;

    writeDb(db);
    return createResponse(config, po);
  }

  if (poKey && method === "delete") {
    const before = db.purchaseOrders.length;
    db.purchaseOrders = db.purchaseOrders.filter((po) => po.poNumber !== poKey);
    if (before === db.purchaseOrders.length) {
      throwApiError(config, 404, "Purchase order not found.");
    }

    writeDb(db);
    return createResponse(config, { success: true });
  }

  if (path === "/invoices" && method === "get") {
    const q = toLower(params.q);
    const { page, size } = parsePage(params);

    const filtered = db.invoices.filter((invoice) => {
      if (!q) return true;
      return (
        invoice.invoiceNo.toLowerCase().includes(q)
        || invoice.customerName.toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered].sort((left, right) => right.issueDate.localeCompare(left.issueDate));

    return createResponse(config, {
      content: paginate(sorted, page, size).map((invoice) => ({
        invoiceNo: invoice.invoiceNo,
        customerName: invoice.customerName,
        issueDate: invoice.issueDate,
        total: invoice.total,
        status: invoice.status,
        store: invoice.store,
      })),
      totalElements: sorted.length,
    });
  }

  if (path === "/invoices" && method === "post") {
    const invoiceNo = String(body.invoiceNo ?? "").trim();
    if (!invoiceNo) {
      throwApiError(config, 400, "Invoice number is required.");
    }

    if (db.invoices.some((invoice) => invoice.invoiceNo.toUpperCase() === invoiceNo.toUpperCase())) {
      throwApiError(config, 409, "Invoice number already exists.");
    }

    const linesRaw = Array.isArray(body.lines) ? body.lines : [];
    const lines: DemoInvoiceLine[] = linesRaw
      .filter((line) => line && typeof line === "object")
      .map((line, index) => {
        const row = line as Record<string, unknown>;
        return {
          id: `invl-${Date.now()}-${index}`,
          sku: row.sku ? String(row.sku) : null,
          description: String(row.description ?? "").trim(),
          quantity: Math.max(0, safeNumber(row.quantity, 0)),
          unitPrice: Math.max(0, safeNumber(row.unitPrice, 0)),
          discountRate: Math.max(0, safeNumber(row.discountRate, 0)),
          taxRate: Math.max(0, safeNumber(row.taxRate, 0)),
        };
      })
      .filter((line) => line.description && line.quantity > 0);

    const shippingFee = Math.max(0, safeNumber(body.shippingFee, 0));
    const invoiceDiscountRate = Math.max(0, safeNumber(body.invoiceDiscountRate, 0));
    const totals = computeInvoiceTotals(lines, shippingFee, invoiceDiscountRate);

    const store = db.stores[0]
      ? { id: db.stores[0].id, name: db.stores[0].name, code: db.stores[0].code }
      : null;

    const next: DemoInvoice = {
      invoiceNo,
      status: String(body.status ?? "pending"),
      currency: String(body.currency ?? "AED"),
      issueDate: String(body.issueDate ?? isoDate(0)).slice(0, 10),
      dueDate: body.dueDate ? String(body.dueDate).slice(0, 10) : null,
      paymentTerms: body.paymentTerms ? String(body.paymentTerms) : null,
      customerName: String(body.customerName ?? "Walk-in Customer").trim(),
      customerEmail: body.customerEmail ? String(body.customerEmail) : null,
      customerPhone: body.customerPhone ? String(body.customerPhone) : null,
      customerTRN: body.customerTRN ? String(body.customerTRN) : null,
      billingAddress: body.billingAddress ? String(body.billingAddress) : null,
      notes: body.notes ? String(body.notes) : null,
      internalNotes: body.internalNotes ? String(body.internalNotes) : null,
      shippingFee,
      invoiceDiscountRate,
      subtotal: totals.subtotal,
      lineDiscountTotal: totals.lineDiscountTotal,
      invoiceDiscount: totals.invoiceDiscount,
      taxTotal: totals.taxTotal,
      total: totals.total,
      store,
      lines,
    };

    db.invoices.unshift(next);
    writeDb(db);
    return createResponse(config, next, 201);
  }

  const invoiceKey = parseInvoiceKey(path);
  if (invoiceKey && method === "get") {
    const invoice = db.invoices.find((item) => item.invoiceNo === invoiceKey);
    if (!invoice) {
      throwApiError(config, 404, "Invoice not found.");
    }

    return createResponse(config, invoice);
  }

  if (invoiceKey && method === "put") {
    const invoice = db.invoices.find((item) => item.invoiceNo === invoiceKey);
    if (!invoice) {
      throwApiError(config, 404, "Invoice not found.");
    }

    invoice.status = String(body.status ?? invoice.status);
    invoice.currency = String(body.currency ?? invoice.currency);
    invoice.issueDate = String(body.issueDate ?? invoice.issueDate).slice(0, 10);
    invoice.dueDate = body.dueDate ? String(body.dueDate).slice(0, 10) : null;
    invoice.paymentTerms = body.paymentTerms ? String(body.paymentTerms) : null;
    invoice.customerName = String(body.customerName ?? invoice.customerName).trim() || invoice.customerName;
    invoice.customerEmail = body.customerEmail ? String(body.customerEmail) : null;
    invoice.customerPhone = body.customerPhone ? String(body.customerPhone) : null;
    invoice.customerTRN = body.customerTRN ? String(body.customerTRN) : null;
    invoice.billingAddress = body.billingAddress ? String(body.billingAddress) : null;
    invoice.notes = body.notes ? String(body.notes) : null;
    invoice.internalNotes = body.internalNotes ? String(body.internalNotes) : null;
    invoice.shippingFee = Math.max(0, safeNumber(body.shippingFee, invoice.shippingFee));
    invoice.invoiceDiscountRate = Math.max(0, safeNumber(body.invoiceDiscountRate, invoice.invoiceDiscountRate));

    if (Array.isArray(body.lines)) {
      invoice.lines = body.lines
        .filter((line) => line && typeof line === "object")
        .map((line, index) => {
          const row = line as Record<string, unknown>;
          return {
            id: `invl-${Date.now()}-${index}`,
            sku: row.sku ? String(row.sku) : null,
            description: String(row.description ?? "").trim(),
            quantity: Math.max(0, safeNumber(row.quantity, 0)),
            unitPrice: Math.max(0, safeNumber(row.unitPrice, 0)),
            discountRate: Math.max(0, safeNumber(row.discountRate, 0)),
            taxRate: Math.max(0, safeNumber(row.taxRate, 0)),
          };
        })
        .filter((line) => line.description && line.quantity > 0);
    }

    const totals = computeInvoiceTotals(invoice.lines, invoice.shippingFee, invoice.invoiceDiscountRate);
    invoice.subtotal = totals.subtotal;
    invoice.lineDiscountTotal = totals.lineDiscountTotal;
    invoice.invoiceDiscount = totals.invoiceDiscount;
    invoice.taxTotal = totals.taxTotal;
    invoice.total = totals.total;

    writeDb(db);
    return createResponse(config, invoice);
  }

  if (invoiceKey && method === "delete") {
    const before = db.invoices.length;
    db.invoices = db.invoices.filter((invoice) => invoice.invoiceNo !== invoiceKey);
    if (before === db.invoices.length) {
      throwApiError(config, 404, "Invoice not found.");
    }

    writeDb(db);
    return createResponse(config, { success: true });
  }

  if (path === "/users" && method === "get") {
    return createResponse(config, db.users);
  }

  if (path === "/users" && method === "post") {
    const next: DemoUser = {
      id: `user-${Date.now()}`,
      name: String(body.name ?? body.email ?? "New User").trim(),
      email: String(body.email ?? "").trim().toLowerCase(),
      role: toLower(body.role) === "owner" || toLower(body.role) === "owner"
        ? "OWNER"
        : "SHOP_USER",
      status: toLower(body.status) === "inactive" ? "Inactive" : "Active",
      active: toLower(body.status) !== "inactive",
      perms: Math.max(0, Math.floor(safeNumber(body.perms, 0))),
      lastLoginAt: null,
    };

    if (!next.email) {
      throwApiError(config, 400, "Email is required.");
    }

    if (db.users.some((user) => user.email.toLowerCase() === next.email.toLowerCase())) {
      throwApiError(config, 409, "Email already exists.");
    }

    db.users.push(next);
    writeDb(db);
    return createResponse(config, next, 201);
  }

  if (path === "/stores" && method === "get") {
    return createResponse(config, db.stores);
  }

  if (path === "/stores" && method === "post") {
    const next: DemoStore = {
      id: `store-${Date.now()}`,
      name: String(body.name ?? "New Store").trim(),
      code: String(body.code ?? `S${Date.now().toString().slice(-4)}`),
      type: String(body.type ?? "branch"),
      status: String(body.status ?? "active"),
      currency: String(body.currency ?? "AED"),
      addressLine1: String(body.addressLine1 ?? ""),
      addressLine2: String(body.addressLine2 ?? ""),
      city: String(body.city ?? "Dubai"),
      country: String(body.country ?? "UAE"),
      poBox: String(body.poBox ?? ""),
      mapsLink: String(body.mapsLink ?? ""),
      storePhone: String(body.storePhone ?? ""),
      storeEmail: String(body.storeEmail ?? ""),
      managerName: String(body.managerName ?? ""),
      managerPhone: String(body.managerPhone ?? ""),
      openingTime: String(body.openingTime ?? "09:00"),
      closingTime: String(body.closingTime ?? "21:00"),
      workingDays: String(body.workingDays ?? "Mon,Tue,Wed,Thu,Fri"),
      vatRegistered: Boolean(body.vatRegistered),
      vatNumber: String(body.vatNumber ?? ""),
      notes: String(body.notes ?? ""),
    };

    db.stores.push(next);
    writeDb(db);
    return createResponse(config, next, 201);
  }

  const storeKey = parseStoreKey(path);
  if (storeKey && method === "get") {
    const store = db.stores.find((item) => item.id === storeKey);
    if (!store) {
      throwApiError(config, 404, "Store not found.");
    }

    return createResponse(config, store);
  }

  if (storeKey && method === "patch") {
    const store = db.stores.find((item) => item.id === storeKey);
    if (!store) {
      throwApiError(config, 404, "Store not found.");
    }

    store.name = String(body.name ?? store.name).trim() || store.name;
    store.code = String(body.code ?? store.code).trim() || store.code;
    store.type = String(body.type ?? store.type);
    store.status = String(body.status ?? store.status);
    store.currency = String(body.currency ?? store.currency);
    store.addressLine1 = String(body.addressLine1 ?? store.addressLine1);
    store.addressLine2 = String(body.addressLine2 ?? store.addressLine2);
    store.city = String(body.city ?? store.city);
    store.country = String(body.country ?? store.country);
    store.poBox = String(body.poBox ?? store.poBox);
    store.mapsLink = String(body.mapsLink ?? store.mapsLink);
    store.storePhone = String(body.storePhone ?? store.storePhone);
    store.storeEmail = String(body.storeEmail ?? store.storeEmail);
    store.managerName = String(body.managerName ?? store.managerName);
    store.managerPhone = String(body.managerPhone ?? store.managerPhone);
    store.openingTime = String(body.openingTime ?? store.openingTime);
    store.closingTime = String(body.closingTime ?? store.closingTime);
    store.workingDays = String(body.workingDays ?? store.workingDays);
    store.vatRegistered = typeof body.vatRegistered === "boolean" ? body.vatRegistered : store.vatRegistered;
    store.vatNumber = String(body.vatNumber ?? store.vatNumber);
    store.notes = String(body.notes ?? store.notes);

    writeDb(db);
    return createResponse(config, store);
  }

  const storeUserKey = parseStoreUserKey(path);
  if (storeUserKey && method === "post") {
    const store = db.stores.find((item) => item.id === storeUserKey);
    if (!store) {
      throwApiError(config, 404, "Store not found.");
    }

    const userId = String(body.userId ?? "").trim();
    if (!db.users.some((user) => user.id === userId)) {
      throwApiError(config, 404, "User not found.");
    }

    const exists = db.storeUsers.some(
      (assignment) => assignment.storeId === storeUserKey && assignment.userId === userId,
    );

    if (exists) {
      throwApiError(config, 409, "User is already assigned to this store.");
    }

    db.storeUsers.push({
      storeId: storeUserKey,
      userId,
      role: String(body.role ?? "Staff"),
    });
    writeDb(db);
    return createResponse(config, { success: true }, 201);
  }

  if (path === "/settings" && method === "get") {
    return createResponse(config, db.settings);
  }

  if (path === "/settings" && method === "put") {
    db.settings = {
      ...db.settings,
      ...body,
      lastBackupAt: db.settings.lastBackupAt,
      lastBackupSizeMb: db.settings.lastBackupSizeMb,
    };
    writeDb(db);
    return createResponse(config, db.settings);
  }

  if (path === "/settings/logo" && method === "post") {
    const file = body.file;
    const fileName = file && typeof file === "object" && "name" in (file as Record<string, unknown>)
      ? String((file as { name?: unknown }).name ?? "demo-logo.png")
      : "demo-logo.png";

    db.settings.logoFileName = fileName;
    writeDb(db);
    return createResponse(config, db.settings);
  }

  if (path === "/settings/logo" && method === "delete") {
    db.settings.logoFileName = null;
    writeDb(db);
    return createResponse(config, db.settings);
  }

  if (path === "/settings/backup-now" && method === "post") {
    db.settings.lastBackupAt = nowIso();
    db.settings.lastBackupSizeMb = Number((1 + Math.random() * 3).toFixed(2));
    writeDb(db);
    return createResponse(config, db.settings);
  }

  if (path === "/settings/backup" && method === "get") {
    return createResponse(config, {
      exportedAt: nowIso(),
      source: "billora-demo-account",
      data: db,
    });
  }

  if (method === "get") {
    return createResponse(config, { success: true, message: "Demo mock fallback response." });
  }

  return createResponse(config, { success: true, message: "Demo mock action completed." }, 201);
}

export function attachDemoMockAdapter(api: AxiosInstance) {
  api.interceptors.request.use((config) => {
    if (!shouldUseDemoMock(config)) {
      return config;
    }

    config.adapter = async (innerConfig) => {
      const internalConfig = innerConfig as InternalAxiosRequestConfig;
      return handleDemoRequest(internalConfig);
    };

    return config;
  });
}
