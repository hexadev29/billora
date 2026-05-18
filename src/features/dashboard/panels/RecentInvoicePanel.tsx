import { FileText, ArrowUpRight } from "lucide-react";
import RecentInvoiceItem from "../components/RecentInvoiceItem";

interface Item{
    name: string;
    id: string;
    date: string;
    amount: string;
    status: "paid" | "pending" | "overdue";
}

interface Props{
    items: Item[];
}

const RecentInvoicePanel = ({items}: Props) => {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <FileText size={20} className="text-white" />
                    <h3 className="text-lg font-semibold text-white">Recent Invoices</h3>
                </div>

                <button className="group flex items-center gap-1 text-white text-sm hover:text-blue-400 hover:text-base transition-all duration-200">
                    View All 
                    <ArrowUpRight className="w-4 h-4 transition-all duration-200 group-hover:w-5 group-hover:h-5" />
                </button>
            </div>

            {/* Body */}
            <div className="space-y-4">
                {items.length === 0 ? (
                    <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-6 text-center text-sm text-white/40">
                        No recent invoices are available yet.
                    </div>
                ) : (
                    items.map((item, index) => (
                        <RecentInvoiceItem key={index} {...item}/>
                    ))
                )}
            </div>
        </div>
    )
}

export default RecentInvoicePanel;
