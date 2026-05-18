import { ArrowUp, ArrowDown } from "lucide-react";

interface Props {
    type: "pending" | "received";
}

export default function MovementBadge({ type }: Props) {
    const config = {
        pending: {
            label: "pending",
            color: "bg-yellow-500/10 text-yellow-400",
            icon: <ArrowUp className="w-4 h-4" />
        },
        received: {
            label: "received",
            color: "bg-green-500/10 text-green-400",
            icon: <ArrowDown className="w-4 h-4" />
        }
    }

    const item = config[type as keyof typeof config];

    return(
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs border border-none rounded-xl ${item.color}`}>
            {item.icon}
            {item.label}
        </div>
    )
}