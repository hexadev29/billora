export type StoreDesignation =
    | "Store Manager"
    | "Assistant Manager"
    | "Cashier"
    | "Sales Staff"
    | "Stock Controller"
    | "Delivery Staff"
    | "Security";

export interface StoreUser {
    userId: string;
    name: string;
    email: string;
    designation: StoreDesignation;
    isActive: boolean;
    joinedAt: string;
}

export type StoreStatus = "active" | "inactive" | "coming_soon";
export type StoreType = "main" | "branch" | "warehouse" | "outlet" | "kiosk";

export interface ManagedStore {
    id: string;
    name: string;
    code: string;
    type: StoreType;
    status: StoreStatus;
    city: string;
    address: string;
    phone: string;
    email: string;
    openTime: string;
    closeTime: string;
    workingDays: string[];
    users: StoreUser[];
}

export const DESIGNATIONS: StoreDesignation[] = [
    "Store Manager",
    "Assistant Manager",
    "Cashier",
    "Sales Staff",
    "Stock Controller",
    "Delivery Staff",
    "Security",
];

export const mockManagedStores: ManagedStore[] = [
    {
        id: "STR-001",
        name: "Dubai Main Branch",
        code: "STR-001",
        type: "main",
        status: "active",
        city: "Dubai",
        address: "Shop 12, Al Reem Tower, Khalidiyah Street",
        phone: "+971 4 123 4567",
        email: "dubai@billora.ae",
        openTime: "09:00",
        closeTime: "22:00",
        workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        users: [
            { userId: "1", name: "Ahmed Khan", email: "ahmed@stockpro.ae", designation: "Store Manager", isActive: true, joinedAt: "2024-01-10" },
            { userId: "2", name: "Sarah Al Maktoum", email: "sarah@stockpro.ae", designation: "Cashier", isActive: true, joinedAt: "2024-03-15" },
            { userId: "3", name: "Mohammed Rashid", email: "mohammed@stockpro.ae", designation: "Sales Staff", isActive: true, joinedAt: "2024-05-01" },
        ],
    },
    {
        id: "STR-002",
        name: "Abu Dhabi Branch",
        code: "STR-002",
        type: "branch",
        status: "active",
        city: "Abu Dhabi",
        address: "Unit 4B, Gold Souk Plaza, Al Sabkha Road",
        phone: "+971 2 456 7890",
        email: "abudhabi@billora.ae",
        openTime: "09:00",
        closeTime: "21:00",
        workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        users: [
            { userId: "4", name: "Fatima Al Hassan", email: "fatima@stockpro.ae", designation: "Store Manager", isActive: true, joinedAt: "2024-02-20" },
            { userId: "5", name: "Omar Abdullah", email: "omar@stockpro.ae", designation: "Stock Controller", isActive: false, joinedAt: "2024-06-11" },
        ],
    },
    {
        id: "STR-003",
        name: "Sharjah Outlet",
        code: "STR-003",
        type: "outlet",
        status: "active",
        city: "Sharjah",
        address: "Shop 8, Al Wahda Complex, King Abdul Aziz Street",
        phone: "+971 6 789 0123",
        email: "sharjah@billora.ae",
        openTime: "10:00",
        closeTime: "22:00",
        workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        users: [],
    },
    {
        id: "STR-004",
        name: "RAK Warehouse",
        code: "STR-004",
        type: "warehouse",
        status: "inactive",
        city: "Ras Al Khaimah",
        address: "Warehouse Block C, Industrial Area 2",
        phone: "+971 7 234 5678",
        email: "rak@billora.ae",
        openTime: "08:00",
        closeTime: "17:00",
        workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        users: [
            { userId: "3", name: "Mohammed Rashid", email: "mohammed@stockpro.ae", designation: "Delivery Staff", isActive: true, joinedAt: "2024-07-01" },
        ],
    },
];

// All available users that can be added to stores
export const allAvailableUsers = [
    { userId: "1", name: "Ahmed Khan", email: "ahmed@stockpro.ae" },
    { userId: "2", name: "Sarah Al Maktoum", email: "sarah@stockpro.ae" },
    { userId: "3", name: "Mohammed Rashid", email: "mohammed@stockpro.ae" },
    { userId: "4", name: "Fatima Al Hassan", email: "fatima@stockpro.ae" },
    { userId: "5", name: "Omar Abdullah", email: "omar@stockpro.ae" },
];
