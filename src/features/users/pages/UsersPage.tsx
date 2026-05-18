import UsersHeaders from "../panels/UsersHeaders";
import UsersSummaryPanel from "../panels/UsersSummaryPanel";
import UsersFilters from "../panels/UsersFilters";
import UserCardPanel from "../panels/UserCardPanel";
import { useUsers } from "../hooks/useUsers";

const UsersPage = () => {
    const {
        users,
        filteredUsers,
        search,
        setSearch,
        roleFilter,
        setRoleFilter,
        isLoading,
        error,
        refetchUsers,
    } = useUsers();

    return(
        <div className="space-y-6">
            <UsersHeaders />
            <UsersSummaryPanel
                totalUsers={users.length}
                activeUsers={users.filter((user) => user.isActive).length}
                shopUsers={users.filter((user) => user.role === "shop_user").length}
            />
            <UsersFilters
                search={search}
                onSearchChange={setSearch}
                activeRole={roleFilter}
                onRoleChange={setRoleFilter}
            />

            {error && (
                <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4">
                    <div className="text-sm text-red-200">{error}</div>
                    <button
                        type="button"
                        onClick={refetchUsers}
                        className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                    >
                        Retry
                    </button>
                </div>
            )}

            {isLoading ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                    Loading users...
                </div>
            ) : users.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No users yet</div>
                    <div className="mt-2 text-sm text-white/40">
                        Add your first user to start assigning staff access.
                    </div>
                </div>
            ) : filteredUsers.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No users match your filters</div>
                    <div className="mt-2 text-sm text-white/40">
                        Try changing the search term or selected role.
                    </div>
                </div>
            ) : (
                <UserCardPanel users={filteredUsers} />
            )}

        </div>
    )
}

export default UsersPage;