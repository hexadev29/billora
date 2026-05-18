import OrderHeaders from "../panels/POHeaders";
import POSummaryPanel from "../panels/POSummaryPanel";
import POFilters from "../panels/POFilters";
import POTable from "../panels/POTable";
import { usePurchaseOrders } from "../hooks/usePurchaseOrders";
import DeletePurchaseOrderModal from "../components/DeletePurchaseOrderModal";

const PurchaseOrdersPage = () => {
    const {
        orders,
        filteredOrders,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        isLoading,
        loadError,
        refetchPurchaseOrders,
        deletingPONumber,
        orderToDelete,
        deleteError,
        onDeleteOrder,
        closeDeleteModal,
        confirmDeleteOrder,
    } = usePurchaseOrders();

    return(
        <div className="space-y-6">
            <OrderHeaders />
            <POSummaryPanel orders={filteredOrders} />
            <POFilters
                search={search}
                onSearchChange={setSearch}
                activeFilter={statusFilter}
                onFilterChange={setStatusFilter}
            />

            {isLoading ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                    Loading purchase orders...
                </div>
            ) : loadError ? (
                <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4">
                    <div className="text-sm text-red-200">{loadError}</div>
                    <button
                        type="button"
                        onClick={refetchPurchaseOrders}
                        className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                    >
                        Retry
                    </button>
                </div>
            ) : orders.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No purchase orders yet</div>
                    <div className="mt-2 text-sm text-white/40">
                        Create your first purchase order to start tracking supplier orders.
                    </div>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No purchase orders match your filters</div>
                    <div className="mt-2 text-sm text-white/40">
                        Try changing the search term or status filter.
                    </div>
                </div>
            ) : (
                <POTable
                    data={filteredOrders}
                    totalOrders={orders.length}
                    deletingPONumber={deletingPONumber}
                    onDeleteOrder={onDeleteOrder}
                />
            )}

            <DeletePurchaseOrderModal
                isOpen={Boolean(orderToDelete)}
                poNumber={orderToDelete?.poNumber ?? "this purchase order"}
                isDeleting={Boolean(deletingPONumber)}
                errorMessage={deleteError}
                onCancel={closeDeleteModal}
                onConfirm={confirmDeleteOrder}
            />
        </div>
    )
}

export default PurchaseOrdersPage;
