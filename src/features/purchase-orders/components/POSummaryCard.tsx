interface Props{
    title: string;
    value: string | number;
    sub?: string;
    highlightColor?: string;
}

const POSummaryCard = ({ title, value, sub, highlightColor = "text-white" }: Props) => {

    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 transition duration-200 hover:border-white/20">
            {/* Title */}
            <p className="text-base font-semibold text-white/50">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${highlightColor}`}>{value}</p>
            {sub && <p className="text-base text-[#727272] font-medium mt-1">{sub}</p>}
        </div>
    )
}

export default POSummaryCard;