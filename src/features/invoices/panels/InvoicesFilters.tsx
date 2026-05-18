import { Search, Building, Filter } from "lucide-react";
import FilterSelect from "../components/FilterSelect";
import { type Invoice } from "../../types/invoices.type";

interface FilterOption {
    label: string;
    value: string;
}

interface InvoicesFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    storeType: string;
    onStoreTypeChange: (value: string) => void;
    statusType: "all" | Invoice["status"];
    onStatusTypeChange: (value: "all" | Invoice["status"]) => void;
    storeOptions: FilterOption[];
    statusOptions: FilterOption[];
    dateFrom: string;
    onDateFromChange: (value: string) => void;
    dateTo: string;
    onDateToChange: (value: string) => void;
}

export default function InvoicesFilters({
    search,
    onSearchChange,
    storeType,
    onStoreTypeChange,
    statusType,
    onStatusTypeChange,
    storeOptions,
    statusOptions,
    dateFrom,
    onDateFromChange,
    dateTo,
    onDateToChange,
}: InvoicesFiltersProps) {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-4 flex items-center gap-4">
            {/* Search Input */}
            <div className="flex items-center bg-[#171717] border border-transparent rounded-xl px-4 h-11 flex-1 focus-within:border-white">
                <Search className=" text-white/40 mr-3" />
                <input type="text" value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search by invoice number or customer..." className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full" />
            </div>

            {/* Store Filter */}
            <FilterSelect icon={Building} options={storeOptions} value={storeType} onChange={onStoreTypeChange}/>

            {/* Status Filter */}
            <FilterSelect icon={Filter} options={statusOptions} value={statusType} onChange={(value) => onStatusTypeChange(value as "all" | Invoice["status"])}/>

            {/* Date From */}
            <input type="date" value={dateFrom} onChange={(e) => onDateFromChange(e.target.value)} className="bg-black/40 border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none cursor-pointer scheme-dark"/>
        
            {/* Date To */}
            <input type="date" value={dateTo} onChange={(e) => onDateToChange(e.target.value)} className="bg-black/40 border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none cursor-pointer scheme-dark"/>
        </div>
    )
}