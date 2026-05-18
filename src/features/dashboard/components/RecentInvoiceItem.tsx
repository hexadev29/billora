import { FileText } from "lucide-react";

type InvoiceStatus = "paid" | "pending" | "overdue";

interface Props{
    name: string;
    id: string;
    date: string;
    amount: string;
    status: InvoiceStatus;
}

const statusStyles = {
    paid: "bg-green-500/15 text-green-400",
    pending: "bg-yellow-500/15 text-yellow-400",
    overdue: "bg-red-500/15 text-red-400",
}

const RecentInvoiceItem = ({name, id, date, amount, status}: Props) => {

    return(
        <div className="flex justify-between items-center py-4 transition-all duration-200 rounded-xl px-2 hover:bg-[#1B1B1B] hover:translate-x-1 hover:-translate-y-1 cursor-pointer">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <div className="bg-black p-3 rounded-xl">
                    <FileText size={20} className="text-white" />
                </div>

                <div>
                    <p className="text-white font-medium">
                        {name}
                    </p>
                    <p className="text-sm text-[#A6A6A6] mt-1">
                        {id} • {date}
                    </p>
                </div>
            </div>

            {/* Right Section */}

            <div className="text-right">
                <p className="text-white font-semibold">
                    {amount}
                </p>

                <span className={`inline-flex items-center justify-center text-xs px-3 h-6 rounded-full mt-1 ${statusStyles[status]}`}>
                    {status}
                </span>
            </div>
        </div>
    )
}

export default RecentInvoiceItem;