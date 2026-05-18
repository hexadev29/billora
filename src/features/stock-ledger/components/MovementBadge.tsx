import { type MovementType } from "../../types/ledger.type";
import { ArrowUp, ArrowDown, Repeat } from "lucide-react";

interface Props {
    type: MovementType;
}

export default function MovementBadge({ type }: Props) {
    const config = {
        stock_in: {
            label: "Stock In",
            color: "bg-emerald-500/10 text-emerald-400",
            icon: <ArrowUp className="w-4 h-4" />
        },
        stock_out: {
            label: "Stock Out",
            color: "bg-red-500/10 text-red-400",
            icon: <ArrowDown className="w-4 h-4" />
        },
        transfer: {
            label: "Transfer",
            color: "bg-blue-500/10 text-blue-400",
            icon: <Repeat className="w-4 h-4" />
        }
    }

    const itmem = config[type];

    return(
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs border border-none rounded-xl ${itmem.color}`}>
            {itmem.icon}
            {itmem.label}
        </div>
    )
}