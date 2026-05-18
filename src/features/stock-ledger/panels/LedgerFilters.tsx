import { Search } from "lucide-react";
import FilterSelect from "../components/FilterSelect";
import { type MovementType } from "../../types/ledger.type";
import DateFilterInput from "../components/DateFilterInput";

interface LedgerFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    movementType: MovementType | "all";
    onMovementTypeChange: (value: MovementType | "all") => void;
    dateFrom: string;
    onDateFromChange: (value: string) => void;
    dateTo: string;
    onDateToChange: (value: string) => void;
}

export default function LedgerFilters({
    search,
    onSearchChange,
    movementType,
    onMovementTypeChange,
    dateFrom,
    onDateFromChange,
    dateTo,
    onDateToChange,
}: LedgerFiltersProps) {
    const movementOptions = [
        { label: "All Types", value: "all" },
        { label: "Stock In", value: "stock_in" },
        { label: "Stock Out", value: "stock_out" },
        { label: "Transfer", value: "transfer" },
    ];
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-4 flex items-center gap-4 flex-wrap xl:flex-nowrap">
            {/* Search Input */}
            <div className="flex items-center bg-[#171717] border border-transparent rounded-xl px-4 h-11 flex-1 min-w-72 focus-within:border-white/20">
                <Search className="text-white/40 mr-3" />
                <input type="text" value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search by product code (C/xxx) or name..." className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full" />
            </div>

            {/* Movement Type */}
            <FilterSelect
                options={movementOptions}
                value={movementType}
                onChange={(value) => onMovementTypeChange(value as MovementType | "all")}
                className="w-56 shrink-0"
            />

            {/* Date From */}
            <div className="shrink-0">
                <DateFilterInput value={dateFrom} onChange={onDateFromChange} placeholder="dd-mm-yyyy" />
            </div>

            {/* Date To */}
            <div className="shrink-0">
                <DateFilterInput value={dateTo} onChange={onDateToChange} placeholder="dd-mm-yyyy" />
            </div>
        </div>
    )
}