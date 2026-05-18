import SummaryHeaders from "../panels/SummaryHeaders";
import SummaryFilters from "../panels/SummaryFilters";
import SummaryTable from "../panels/SummaryTable";
import { useStockSummary } from "../hooks/useStockSummary";

const StockSummaryPage = () => {
    const {
        items,
        filteredItems,
        search,
        setSearch,
        isLoading,
        loadError,
        totalStockValue,
        lowStockItems,
        refetchStockSummary,
    } = useStockSummary();

    return(
        <div className="space-y-6">
            <SummaryHeaders totalStockValue={totalStockValue} lowStockItems={lowStockItems} />
            <SummaryFilters search={search} onSearchChange={setSearch} />
        {isLoading ? (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                Loading stock summary...
            </div>
        ) : loadError ? (
            <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4">
                <div className="text-sm text-red-200">{loadError}</div>
                <button
                    type="button"
                    onClick={refetchStockSummary}
                    className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                >
                    Retry
                </button>
            </div>
        ) : items.length === 0 ? (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                <div className="text-base font-medium text-white">No stock items yet</div>
                <div className="mt-2 text-sm text-white/40">
                    Stock summary will appear here once inventory data is available.
                </div>
            </div>
        ) : filteredItems.length === 0 ? (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
                <div className="text-base font-medium text-white">No stock items match your search</div>
                <div className="mt-2 text-sm text-white/40">
                    Try changing the product search term.
                </div>
            </div>
        ) : (
            <SummaryTable data={filteredItems} totalItems={items.length} />
        )}
        </div>
    )
}

export default StockSummaryPage;
