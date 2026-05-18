import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import {
    DESIGNATIONS,
    type ManagedStore,
    type StoreUser,
    type StoreDesignation,
} from "../../data/mockStores";

const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

type ApiStore = {
    id: string;
    name: string;
    code: string;
    type: string;
    status: string;
    city: string;
    addressLine1?: string;
    addressLine2?: string;
    storePhone?: string;
    storeEmail?: string;
    openingTime?: string;
    closingTime?: string;
    workingDays?: string;
};

type ApiUser = {
    id: string;
    name?: string | null;
    email: string;
    role?: string | null;
};

type AvailableUser = {
    userId: string;
    name: string;
    email: string;
};

function normalizeStatus(statusRaw?: string): ManagedStore["status"] {
    const normalized = (statusRaw ?? "").trim().toLowerCase();
    if (normalized === "active") return "active";
    if (normalized === "inactive") return "inactive";
    return "coming_soon";
}

function normalizeType(typeRaw?: string): ManagedStore["type"] {
    const normalized = (typeRaw ?? "").trim().toLowerCase();
    if (normalized === "main") return "main";
    if (normalized === "branch") return "branch";
    if (normalized === "warehouse") return "warehouse";
    if (normalized === "outlet") return "outlet";
    return "kiosk";
}

function mapApiStoreToManagedStore(row: ApiStore): ManagedStore {
    return {
        id: row.id,
        name: row.name,
        code: row.code,
        type: normalizeType(row.type),
        status: normalizeStatus(row.status),
        city: row.city,
        address: [row.addressLine1 ?? "", row.addressLine2 ?? ""].filter(Boolean).join(", "),
        phone: row.storePhone ?? "",
        email: row.storeEmail ?? "",
        openTime: row.openingTime ?? "09:00",
        closeTime: row.closingTime ?? "21:00",
        workingDays: (row.workingDays ?? "").split(",").map((d) => d.trim()).filter(Boolean),
        users: [],
    };
}

export function useStoresPage() {
    const [stores, setStores] = useState<ManagedStore[]>([]);
    const [availableUsers, setAvailableUsers] = useState<AvailableUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive" | "coming_soon">("all");

    // Which store is expanded (showing users panel)
    const [expandedStoreId, setExpandedStoreId] = useState<string | null>(null);

    // Add-user drawer state
    const [addUserStoreId, setAddUserStoreId] = useState<string | null>(null);
    const [addUserId, setAddUserId] = useState("");
    const [addDesignation, setAddDesignation] = useState<StoreDesignation>("Sales Staff");

    useEffect(() => {
        let active = true;

        async function fetchStores() {
            setIsLoading(true);
            setError(null);

            const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
            if (!accessToken) {
                if (!active) return;
                setError("Authentication token missing. Please login again.");
                setIsLoading(false);
                return;
            }

            try {
                const headers = {
                    Authorization: `Bearer ${accessToken}`,
                };

                const [storesResponse, usersResponse] = await Promise.all([
                    api.get<ApiStore[]>("/stores", { headers }),
                    api.get<ApiUser[]>("/users", { headers }),
                ]);

                if (!active) return;
                const storeRows = Array.isArray(storesResponse.data) ? storesResponse.data : [];
                setStores(storeRows.map(mapApiStoreToManagedStore));

                const userRows = Array.isArray(usersResponse.data) ? usersResponse.data : [];
                const mappedUsers = userRows
                    .filter((user) => (user.role ?? "").toUpperCase() !== "OWNER")
                    .map((user) => ({
                        userId: user.id,
                        name: user.name?.trim() || user.email,
                        email: user.email,
                    }));
                setAvailableUsers(mappedUsers);
            } catch (err) {
                if (!active) return;

                let message = "Failed to load stores and users.";
                if (err instanceof AxiosError) {
                    const payload = err.response?.data as { message?: unknown } | undefined;
                    if (typeof payload?.message === "string" && payload.message.trim()) {
                        message = payload.message;
                    } else if (err.response?.status === 401) {
                        message = "Session expired. Please login again.";
                    }
                }

                setError(message);
            } finally {
                if (active) setIsLoading(false);
            }
        }

        void fetchStores();
        return () => {
            active = false;
        };
    }, []);

    const filteredStores = useMemo(() => {
        return stores.filter((s) => {
            const matchesSearch =
                s.name.toLowerCase().includes(search.toLowerCase()) ||
                s.code.toLowerCase().includes(search.toLowerCase()) ||
                s.city.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === "all" || s.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [stores, search, statusFilter]);

    function toggleExpand(storeId: string) {
        setExpandedStoreId((prev) => (prev === storeId ? null : storeId));
        setAddUserStoreId(null);
    }

    function openAddUserDrawer(storeId: string) {
        setAddUserStoreId(storeId);
        setAddUserId("");
        setAddDesignation("Sales Staff");
    }

    function closeAddUserDrawer() {
        setAddUserStoreId(null);
    }

    async function addUserToStore() {
        if (!addUserStoreId || !addUserId) return;

        const userInfo = availableUsers.find((u) => u.userId === addUserId);
        if (!userInfo) return;

        const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
        if (!accessToken) {
            setError("Authentication token missing. Please login again.");
            return;
        }

        try {
            await api.post(
                `/stores/${addUserStoreId}/users`,
                {
                    userId: addUserId,
                    role: addDesignation,
                },
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );
        } catch (err) {
            let message = "Failed to add user to store.";
            if (err instanceof AxiosError) {
                const payload = err.response?.data as { message?: unknown } | undefined;
                if (typeof payload?.message === "string" && payload.message.trim()) {
                    message = payload.message;
                } else if (err.response?.status === 409) {
                    message = "User is already assigned to this store.";
                }
            }

            setError(message);
            return;
        }

        setStores((prev) =>
            prev.map((store) => {
                if (store.id !== addUserStoreId) return store;
                // Prevent duplicates
                if (store.users.some((u) => u.userId === addUserId)) return store;

                const newUser: StoreUser = {
                    userId: userInfo.userId,
                    name: userInfo.name,
                    email: userInfo.email,
                    designation: addDesignation,
                    isActive: true,
                    joinedAt: new Date().toISOString().split("T")[0],
                };
                return { ...store, users: [...store.users, newUser] };
            })
        );

        setError(null);
        closeAddUserDrawer();
    }

    function removeUserFromStore(storeId: string, userId: string) {
        setStores((prev) =>
            prev.map((store) =>
                store.id === storeId
                    ? { ...store, users: store.users.filter((u) => u.userId !== userId) }
                    : store
            )
        );
    }

    function toggleUserActive(storeId: string, userId: string) {
        setStores((prev) =>
            prev.map((store) =>
                store.id === storeId
                    ? {
                          ...store,
                          users: store.users.map((u) =>
                              u.userId === userId ? { ...u, isActive: !u.isActive } : u
                          ),
                      }
                    : store
            )
        );
    }

    function updateUserDesignation(storeId: string, userId: string, designation: StoreDesignation) {
        setStores((prev) =>
            prev.map((store) =>
                store.id === storeId
                    ? {
                          ...store,
                          users: store.users.map((u) =>
                              u.userId === userId ? { ...u, designation } : u
                          ),
                      }
                    : store
            )
        );
    }

    // Available users not yet in a given store
    function getAvailableUsersForStore(storeId: string) {
        const store = stores.find((s) => s.id === storeId);
        if (!store) return availableUsers;
        const existingIds = new Set(store.users.map((u) => u.userId));
        return availableUsers.filter((u) => !existingIds.has(u.userId));
    }

    const stats = useMemo(
        () => ({
            total: stores.length,
            active: stores.filter((s) => s.status === "active").length,
            inactive: stores.filter((s) => s.status === "inactive").length,
            totalUsers: stores.reduce((acc, s) => acc + s.users.length, 0),
        }),
        [stores]
    );

    return {
        stores,
        filteredStores,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        expandedStoreId,
        toggleExpand,
        addUserStoreId,
        openAddUserDrawer,
        closeAddUserDrawer,
        addUserId,
        setAddUserId,
        addDesignation,
        setAddDesignation,
        addUserToStore,
        removeUserFromStore,
        toggleUserActive,
        updateUserDesignation,
        getAvailableUsersForStore,
        stats,
        isLoading,
        error,
        DESIGNATIONS,
        allAvailableUsers: availableUsers,
    };
}

