import { Search } from "lucide-react";

interface Props{
    value: string;
    onChange: (value: string) => void;
}

export default function SearchInputs({value, onChange}: Props){
    return(
        <div className="relative w-full">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-[#141414] border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-white" />
        </div>
    )
}