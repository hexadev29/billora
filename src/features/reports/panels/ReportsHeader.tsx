import { Download } from "lucide-react";

const ReportsHeader = () => {
    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Sales Reports 
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Analytics and performance insights
                </p>
            </div>

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all">
                    <Download size={16} />
                    Export CSV
                </button>

                <button className="flex items-center gap-2 bg-white/90 text-black hover:bg-white/50 px-4 py-2 rounded-xl text-base transition-all">
                    <Download size={20} />
                    Export Excel
                </button>
            </div>
        </div>
    )
}

export default ReportsHeader;