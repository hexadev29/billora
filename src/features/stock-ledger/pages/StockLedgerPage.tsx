import LedgerHeader from "../panels/LedgerHeader";
import LedgerFilters from "../panels/LedgerFilters";
import LedgerTable from "../panels/LedgerTable";
import { useStockLedger } from "../hooks/useStockLedger";

const StockLedgerPage = () => {
    const {
        totalEntries,
        filteredEntries,
        isLoading,
        error,
        search,
        setSearch,
        movementType,
        setMovementType,
        dateFrom,
        setDateFrom,
        dateTo,
        setDateTo,
        refetchLedger,
        isImporting,
        exportCsv,
        importCsv,
    } = useStockLedger();


    return(
        <div className="space-y-6">
            <LedgerHeader onExportCsv={exportCsv} onImportCsv={importCsv} isImporting={isImporting} />
            <LedgerFilters
                search={search}
                onSearchChange={setSearch}
                movementType={movementType}
                onMovementTypeChange={setMovementType}
                dateFrom={dateFrom}
                onDateFromChange={setDateFrom}
                dateTo={dateTo}
                onDateToChange={setDateTo}
            />
            {isLoading ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                    Loading stock ledger...
                </div>
            ) : error ? (
                <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4">
                    <div className="text-sm text-red-200">{error}</div>
                    <button
                        type="button"
                        onClick={refetchLedger}
                        className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                    >
                        Retry
                    </button>
                </div>
            ) : totalEntries === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No stock entries yet</div>
                    <div className="mt-2 text-sm text-white/40">
                        Add your first stock movement to start building the ledger.
                    </div>
                </div>
            ) : filteredEntries.length === 0 ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                    <div className="text-base font-medium text-white">No ledger entries match your filters</div>
                    <div className="mt-2 text-sm text-white/40">
                        Try changing the search term, movement type, or date range.
                    </div>
                </div>
            ) : (
                <LedgerTable data={filteredEntries} totalEntries={totalEntries} />
            )}
        </div>
    )
}

export default StockLedgerPage;
