interface Props{
    title: string;
    value: string | number;
    highlightColor?: string;
}

const InvoicesSummaryCard = ({ title, value, highlightColor = "text-white" }: Props) => {

    return(
        <div className="bg-[#141414] border border-white/5 rounded-xl p-5 transition duration-200 hover:border-white/20">
            {/* Title */}
            <p className="text-base font-semibold text-white/50">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${highlightColor}`}>{value}</p>
        </div>
    )
}

export default InvoicesSummaryCard;