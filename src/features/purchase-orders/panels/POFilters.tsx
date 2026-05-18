import { Search } from "lucide-react";

const filters = [
    "All",
    "Pending",
    "Received",
] as const;

type StatusFilter = "All" | "Pending" | "Received";

interface POFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    activeFilter: StatusFilter;
    onFilterChange: (value: StatusFilter) => void;
}

const POFilters = ({ search, onSearchChange, activeFilter, onFilterChange }: POFiltersProps) => {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl px-5 p-4 flex items-center gap-6 flex-nowrap">
            {/* Search Input */}
            <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
                    <Search size={18} className="text-white/40" />
                </div>
                <input type="text" value={search} onChange={(e) => onSearchChange(e.target.value)} className="w-full h-11 bg-[#171717] border border-transparent rounded-xl pl-11 pr-4 text-base leading-none focus:outline-none focus:border-white" placeholder="Search by PO number or Supplier..." />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 shrink-0">
                {filters.map((item) => (
                    <button key={item} onClick={() => onFilterChange(item)} className={`h-11 flex items-center px-4 text-base rounded-xl transition-all duration-200 ${activeFilter === item ? "bg-white/90 text-black" : "bg-transparent text-white/60 hover:bg-white/10"}`}>{item}</button>
                ))}
            </div>
        </div>
    )
}

export default POFilters;