import { useNavigate } from "react-router-dom";
import {
    Building2,
    ChevronDown,
    ChevronUp,
    Pencil,
    Plus,
    Search,
    Trash2,
    UserPlus,
    UserRound,
    Users,
} from "lucide-react";
import { useStoresPage } from "../hooks/useStoresPage";
import AppSelect from "@/shared/components/AppSelect";

const inputBase =
    "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15 transition";

function StatusBadge({ status }: { status: "active" | "inactive" | "coming_soon" }) {
    const cls =
        status === "active"
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
            : status === "inactive"
                ? "bg-red-500/10 border-red-500/20 text-red-300"
                : "bg-amber-500/10 border-amber-500/20 text-amber-300";

    return (
        <span className={`px-2.5 py-1 rounded-lg border text-xs font-medium capitalize ${cls}`}>
            {status.replace("_", " ")}
        </span>
    );
}

export default function StoresPage() {
    const navigate = useNavigate();

    const {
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
    } = useStoresPage();

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-3xl font-bold text-white">Stores Management</h1>
                    <p className="text-[#878787] font-semibold mt-1">
                        Manage stores and assign or remove users with designation from one place
                    </p>
                </div>

                <button
                    onClick={() => navigate("/app/settings/add-store")}
                    className="h-11 px-4 rounded-xl bg-white/90 text-black hover:bg-white/70 transition font-medium flex items-center gap-2"
                >
                    <Plus size={16} />
                    Add New Store
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/40">Total Stores</div>
                    <div className="text-2xl font-bold mt-1">{stats.total}</div>
                </div>
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/40">Active Stores</div>
                    <div className="text-2xl font-bold mt-1">{stats.active}</div>
                </div>
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/40">Inactive Stores</div>
                    <div className="text-2xl font-bold mt-1">{stats.inactive}</div>
                </div>
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/40">Assigned Users</div>
                    <div className="text-2xl font-bold mt-1">{stats.totalUsers}</div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="relative md:col-span-2">
                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className={inputBase + " pl-10"}
                            placeholder="Search by store name, code, or city"
                        />
                    </div>
                    <AppSelect
                        value={statusFilter}
                        onChange={(next) => setStatusFilter(next as "all" | "active" | "inactive" | "coming_soon")}
                        options={[
                            { label: "All Statuses", value: "all" },
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                            { label: "Coming Soon", value: "coming_soon" },
                        ]}
                        className="w-full"
                        searchable={false}
                    />
                </div>
            </div>

            {/* Store Cards */}
            <div className="space-y-4">
                {error && (
                    <div className="bg-red-950/30 border border-red-500/20 rounded-2xl p-4 text-sm text-red-200">
                        {error}
                    </div>
                )}

                {isLoading ? (
                    <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                        Loading stores...
                    </div>
                ) : (
                    filteredStores.length === 0 ? (
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                            <div className="text-base font-medium text-white">No stores found</div>
                            <div className="mt-2 text-sm text-white/40">
                                Try changing the search term or status filter.
                            </div>
                        </div>
                    ) : (
                        filteredStores.map((store) => {
                        const expanded = expandedStoreId === store.id;
                        const addDrawerOpen = addUserStoreId === store.id;
                        const availableUsers = getAvailableUsersForStore(store.id);

                        return (
                            <div key={store.id} className="bg-[#141414] border border-white/5 rounded-2xl">
                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-4 flex-wrap">
                                        <div className="flex items-start gap-4 min-w-0">
                                            <div className="w-11 h-11 rounded-xl bg-black border border-white/5 flex items-center justify-center shrink-0">
                                                <Building2 size={20} className="text-white/60" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <h2 className="text-lg font-semibold text-white truncate">{store.name}</h2>
                                                    <StatusBadge status={store.status} />
                                                </div>
                                                <div className="text-xs text-white/40 mt-1">
                                                    {store.code} | {store.city} | {store.type}
                                                </div>
                                                <div className="text-sm text-white/50 mt-2">{store.address}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 flex-wrap">
                                            <button
                                                onClick={() => navigate(`/app/settings/edit-store/${store.id}`)}
                                                className="h-10 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition text-sm font-medium flex items-center gap-2"
                                            >
                                                <Pencil size={16} />
                                                Edit Store
                                            </button>
                                            <button
                                                onClick={() => openAddUserDrawer(store.id)}
                                                className="h-10 px-4 rounded-xl bg-white/90 text-black hover:bg-white/70 transition text-sm font-medium flex items-center gap-2"
                                            >
                                                <UserPlus size={16} />
                                                Add User
                                            </button>
                                            <button
                                                onClick={() => toggleExpand(store.id)}
                                                className="h-10 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition text-sm font-medium flex items-center gap-2"
                                            >
                                                <Users size={16} />
                                                {store.users.length} Users
                                                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {addDrawerOpen && (
                                    <div className="border-t border-white/5 p-5 bg-black/20">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                            <div className="md:col-span-2">
                                                <label className="text-xs text-white/40 mb-1.5 block">Select User</label>
                                                <AppSelect
                                                    value={addUserId}
                                                    onChange={setAddUserId}
                                                    placeholder="Choose user"
                                                    options={availableUsers.map((u) => ({
                                                        label: `${u.name} (${u.email})`,
                                                        value: u.userId,
                                                    }))}
                                                    className="w-full"
                                                    searchable
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs text-white/40 mb-1.5 block">Designation</label>
                                                <AppSelect
                                                    value={addDesignation}
                                                    onChange={(next) => setAddDesignation(next as never)}
                                                    options={DESIGNATIONS.map((d) => ({ label: d, value: d }))}
                                                    className="w-full"
                                                    searchable={false}
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 justify-end">
                                            <button
                                                onClick={closeAddUserDrawer}
                                                className="h-10 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition text-sm"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={addUserToStore}
                                                disabled={!addUserId}
                                                className={
                                                    "h-10 px-4 rounded-xl text-sm font-medium transition " +
                                                    (addUserId ? "bg-white/90 text-black hover:bg-white/70" : "bg-white/10 text-white/40 cursor-not-allowed")
                                                }
                                            >
                                                Add To Store
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {expanded && (
                                    <div className="border-t border-white/5 p-5">
                                        {store.users.length === 0 ? (
                                            <div className="text-sm text-white/40">No users assigned yet.</div>
                                        ) : (
                                            <div className="space-y-3">
                                                {store.users.map((u) => (
                                                    <div
                                                        key={u.userId}
                                                        className="bg-black/20 border border-white/5 rounded-xl px-4 py-3 flex items-center justify-between gap-4 flex-wrap"
                                                    >
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <div className="w-9 h-9 rounded-lg bg-black border border-white/5 flex items-center justify-center shrink-0">
                                                                <UserRound size={16} className="text-white/50" />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <div className="text-sm font-medium truncate">{u.name}</div>
                                                                <div className="text-xs text-white/40 truncate">{u.email}</div>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <AppSelect
                                                                value={u.designation}
                                                                onChange={(next) => updateUserDesignation(store.id, u.userId, next as never)}
                                                                options={DESIGNATIONS.map((d) => ({ label: d, value: d }))}
                                                                className="w-44"
                                                                searchable={false}
                                                            />

                                                            <button
                                                                onClick={() => toggleUserActive(store.id, u.userId)}
                                                                className={
                                                                    "h-9 px-3 rounded-lg border text-xs transition " +
                                                                    (u.isActive
                                                                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                                                                        : "bg-red-500/10 border-red-500/20 text-red-300")
                                                                }
                                                            >
                                                                {u.isActive ? "Active" : "Inactive"}
                                                            </button>

                                                            <button
                                                                onClick={() => removeUserFromStore(store.id, u.userId)}
                                                                className="h-9 w-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 transition flex items-center justify-center"
                                                                aria-label="Remove user"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                        })
                    )
                )}
            </div>
        </div>
    );
}

