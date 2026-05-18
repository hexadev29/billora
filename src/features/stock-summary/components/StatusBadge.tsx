interface Props{
    available: number;
    threshold: number;
}

const StatusBadge = ({ available, threshold }: Props) => {
    const isCritical = available <= threshold;

    return(
        <span className={`px-6 py-1 rounded-lg text-xs font-medium ${isCritical ? "bg-red-500/10 text-red-500" : "bg-emerald-500/10 text-emerald-500"}`}>{isCritical ? "Critical" : "OK"}</span>
    )
}

export default StatusBadge;