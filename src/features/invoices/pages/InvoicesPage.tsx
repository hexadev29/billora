import InvoicesHeader from "../panels/InvoicesHeaders";
import InvoicesSummaryPanel from "../panels/InvoicesSummaryPanel";
import InvoicesFilters from "../panels/InvoicesFilters";
import InvoicesTable from "../panels/InvoicesTable";
import { useInvoices } from "../hooks/useInvoices";
import DeleteInvoiceModal from "../components/DeleteInvoiceModal";

const InvoicesPage = () => {
    const {
        invoices,
        filteredInvoices,
        storeOptions,
        statusOptions,
        search,
        setSearch,
        storeFilter,
        setStoreFilter,
        statusFilter,
        setStatusFilter,
        dateFrom,
        setDateFrom,
        dateTo,
        setDateTo,
        isLoading,
        loadError,
        refetchInvoices,
        deletingInvoiceNo,
        invoiceToDelete,
        deleteError,
        onDeleteInvoice,
        closeDeleteModal,
        confirmDeleteInvoice,
    } = useInvoices();

    return(
        <div className="space-y-6">
            <InvoicesHeader />
            <InvoicesSummaryPanel invoices={filteredInvoices} />
            <InvoicesFilters
                search={search}
                onSearchChange={setSearch}
                storeType={storeFilter}
                onStoreTypeChange={setStoreFilter}
                statusType={statusFilter}
                onStatusTypeChange={setStatusFilter}
                storeOptions={storeOptions}
                statusOptions={statusOptions}
                dateFrom={dateFrom}
                onDateFromChange={setDateFrom}
                dateTo={dateTo}
                onDateToChange={setDateTo}
            />
            {isLoading ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                    Loading invoices...
                </div>
            ) : loadError ? (
                <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4">
                    <div className="text-sm text-red-200">{loadError}</div>
                    <button
                        type="button"
                        onClick={refetchInvoices}
                        className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                    >
                        Retry
                    </button>
                </div>
            ) : invoices.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No invoices yet</div>
                    <div className="mt-2 text-sm text-white/40">
                        Create your first invoice to start tracking customer billing.
                    </div>
                </div>
            ) : filteredInvoices.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No invoices match your filters</div>
                    <div className="mt-2 text-sm text-white/40">
                        Try changing the search term, date range, store, or status filter.
                    </div>
                </div>
            ) : (
                <InvoicesTable
                    data={filteredInvoices}
                    totalInvoices={invoices.length}
                    deletingInvoiceNo={deletingInvoiceNo}
                    onDeleteInvoice={onDeleteInvoice}
                />
            )}

            <DeleteInvoiceModal
                isOpen={Boolean(invoiceToDelete)}
                invoiceNo={invoiceToDelete?.invoiceNo ?? "this invoice"}
                isDeleting={Boolean(deletingInvoiceNo)}
                errorMessage={deleteError}
                onCancel={closeDeleteModal}
                onConfirm={confirmDeleteInvoice}
            />

        </div>
    )
}

export default InvoicesPage;
