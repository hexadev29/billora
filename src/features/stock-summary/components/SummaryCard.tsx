interface Props{
    title: string;
    value: string | number;
    color: string;
}

export default function SummaryCard({ title, value, color }: Props) {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl px-3 py-2 min-w-[180px]">
            <p className="text-base text-white/50">{title}</p>
            <p className={`text-2xl font-semibold ${color}`}>{value}</p>
        </div>
    )
}