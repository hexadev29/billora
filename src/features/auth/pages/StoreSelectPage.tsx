import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ChevronRight, ShieldCheck, Search, Loader2 } from "lucide-react";
import { useAuth } from "@/features/auth/context/useAuth";
import api from "@/api/axios";
import { APP_PERMISSIONS, decodePermissionBitmask, normalizeRole } from "@/shared/access";
import { setAccessToken } from "../context/authStorage";
import type { AuthUser } from "../context/auth.types";

type Store = {
    storeId: string;
    storeName: string;
    role: string;
};

type SelectStoreResponse = {
    success?: boolean;
    message?: string;
    accessToken?: string;
};

const PENDING_STORES_STORAGE_KEY = "billora_pending_stores";

function readPendingStores(): Store[] {
    try {
        const raw = localStorage.getItem(PENDING_STORES_STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];

        return parsed.filter((item): item is Store => {
            if (!item || typeof item !== "object") return false;
            const row = item as Record<string, unknown>;
            return (
                typeof row.storeId === "string" &&
                typeof row.storeName === "string" &&
                typeof row.role === "string"
            );
        });
    } catch {
        return [];
    }
}

function buildUserFromMe(payload: unknown): AuthUser | null {
    if (!payload || typeof payload !== "object") return null;

    const data = payload as Record<string, unknown>;
    const roleValue = data.role;
    const userIdValue = data.userId;
    const nameValue = data.name;
    const emailValue = data.email;
    const storeIdValue = data.storeId;
    const permsValue = data.perms;

    if (typeof roleValue !== "string" || !roleValue.trim()) return null;

    const role = normalizeRole(roleValue);
    const permissions =
        role === "owner"
            ? [APP_PERMISSIONS.FULL_ACCESS]
            : decodePermissionBitmask(roleValue, typeof permsValue === "number" ? permsValue : null);

    return {
        role,
        permissions,
        id:
            typeof userIdValue === "string" || typeof userIdValue === "number"
                ? userIdValue
                : undefined,
        name:
            typeof nameValue === "string" && nameValue.trim()
                ? nameValue
                : typeof emailValue === "string"
                    ? emailValue
                    : undefined,
        email: typeof emailValue === "string" ? emailValue : undefined,
        storeId:
            typeof storeIdValue === "string" && storeIdValue.trim()
                ? storeIdValue
                : undefined,
    };
}

export default function StoreSelectPage() {
    const navigate = useNavigate();
    const { user, setUser } = useAuth();
    const [search, setSearch] = useState("");
    const [selecting, setSelecting] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const stores = useMemo(() => readPendingStores(), []);
    const hasNoAssignedStores = stores.length === 0;

    const filtered = stores.filter(
        (s) =>
            s.storeName.toLowerCase().includes(search.toLowerCase()) ||
            s.role.toLowerCase().includes(search.toLowerCase())
    );

    async function handleSelect(store: Store) {
        setSelecting(store.storeId);
        setError(null);

        try {
            const response = await api.post<SelectStoreResponse>("/auth/select-store", {
                storeId: store.storeId,
            });

            if (response.data.success !== true || !response.data.accessToken) {
                setError(
                    typeof response.data.message === "string" && response.data.message.trim()
                        ? response.data.message
                        : "Could not select store. Please try again."
                );
                setSelecting(null);
                return;
            }

            setAccessToken(response.data.accessToken);

            const meResponse = await api.get("/auth/me");
            const resolvedUser = buildUserFromMe(meResponse.data);

            if (!resolvedUser) {
                setError("Store selected, but user profile could not be restored.");
                setSelecting(null);
                return;
            }

            setUser(resolvedUser);
            localStorage.setItem("billora_selected_store", JSON.stringify(store));
            localStorage.removeItem(PENDING_STORES_STORAGE_KEY);
            navigate("/app/dashboard");
        } catch {
            setError("Could not select store. Please try again.");
            setSelecting(null);
        }
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <header className="border-b border-white/5 bg-[#0a0a0a]">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#141414] flex items-center justify-center border border-white/5">
                            <ShieldCheck className="text-white/80" size={18} />
                        </div>
                        <div>
                            <div className="text-base font-bold">Billora</div>
                            <div className="text-xs text-white/40">Retail & Billing Management</div>
                        </div>
                    </div>
                    {user && (
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-medium">{user.name}</div>
                                <div className="text-xs text-white/40 capitalize">{user.role}</div>
                            </div>
                            <div className="w-9 h-9 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-center text-sm font-bold">
                                {user.name?.charAt(0).toUpperCase() ?? "U"}
                            </div>
                        </div>
                    )}
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="mb-10 max-w-2xl">
                    <div className="text-xs text-white/40 font-semibold tracking-widest mb-3">
                        STORE SELECTION
                    </div>
                    <h1 className="text-4xl font-bold">Choose a Store</h1>
                    <p className="text-white/50 mt-2 max-w-lg">
                        Select the store you want to work in. Your session will be scoped to the selected store.
                    </p>
                </div>

                <div className="relative mb-8 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by store name or role..."
                        className="w-full bg-[#141414] border border-white/5 rounded-xl pl-11 pr-4 h-11 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/15 transition"
                    />
                </div>

                {error && (
                    <div className="mb-6 max-w-md rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        {error}
                    </div>
                )}

                <div className="flex flex-wrap gap-3 mb-8">
                    <div className="px-4 py-2 rounded-xl bg-[#141414] border border-white/5 text-xs text-white/50">
                        <span className="text-white font-semibold">{stores.length}</span> total stores
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-[#141414] border border-white/5 text-xs text-white/50">
                        <span className="text-white font-semibold">{filtered.length}</span> shown
                    </div>
                </div>

                {hasNoAssignedStores ? (
                    <div className="text-center py-24 text-white/30">
                        <Building2 size={40} className="mx-auto mb-4 opacity-30" />
                        <div className="text-base">No stores are assigned to your account yet.</div>
                        <div className="mt-2 text-sm text-white/20">
                            Please contact the owner or administrator to assign you to a store.
                        </div>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-24 text-white/30">
                        <Search size={40} className="mx-auto mb-4 opacity-30" />
                        <div className="text-base">No stores match your search.</div>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {filtered.map((store) => {
                            const isSelecting = selecting === store.storeId;

                            return (
                                <button
                                    key={store.storeId}
                                    onClick={() => handleSelect(store)}
                                    disabled={!!selecting}
                                    className={
                                        "group relative text-left bg-[#141414] border rounded-2xl p-6 transition-all duration-200 flex flex-col gap-4 min-h-55 " +
                                        (selecting
                                            ? isSelecting
                                                ? "border-white/20 bg-white/5"
                                                : "border-white/5 opacity-40 cursor-not-allowed"
                                            : "border-white/5 hover:border-white/15 hover:bg-[#1a1a1a] cursor-pointer")
                                    }
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="w-11 h-11 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center shrink-0">
                                            <Building2 size={20} className="text-white/60" />
                                        </div>
                                        <div className="flex items-center shrink-0">
                                            {isSelecting ? (
                                                <Loader2 size={16} className="text-white/60 animate-spin" />
                                            ) : (
                                                <ChevronRight
                                                    size={16}
                                                    className="text-white/20 group-hover:text-white/60 transition"
                                                />
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="font-semibold text-white text-base leading-snug">
                                            {store.storeName}
                                        </div>
                                        <div className="mt-0.5 text-xs text-white/40 font-medium">
                                            {store.role}
                                        </div>
                                    </div>

                                    {isSelecting && (
                                        <div className="absolute inset-x-0 bottom-0 h-1 rounded-b-2xl bg-white/30" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
