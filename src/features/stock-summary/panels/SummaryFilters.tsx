import { Search } from "lucide-react";

interface SummaryFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
}

export default function SummaryFilters({ search, onSearchChange }: SummaryFiltersProps) {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-4 flex items-center gap-4">
            {/* Search Input */}
            <div className="flex items-center bg-[#171717] border border-transparent rounded-xl px-4 h-11 flex-1 focus-within:border-white">
                <Search className=" text-white/40 mr-3" />
                <input type="text" value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search by product code (C/xxx) or name..." className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full" />
            </div>
        </div>
    )
}