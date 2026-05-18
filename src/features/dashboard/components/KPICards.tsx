import type { ReactNode } from "react";

interface Props{
    title: string;
    value: string;
    change?: string;
    positive?: boolean;
    icon: ReactNode;
}

const KPICards = ({title, value, change, positive, icon}: Props) => {
    return (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-4 transition-all hover:-translate-y-1 duration-300 ease-in-out">
            <div className="flex items-center justify-between">
                <p className="text-base font-medium text-[#78797C]">{title}</p>
                <div className="w-12 h-12 bg-black border border-none rounded-xl flex items-center justify-center">
                    {icon}
                </div>
            </div>
            <h2 className="text-2xl font-bold text-white">{value}</h2>

            {change && (
                <p className={`text-sm mt-1 ${positive ? "text-green-500" : "text-red-500"}`}>
                    {positive ? "+" : "-"}{change} vs last month
                </p>
            )}
        </div>
    )
}

export default KPICards;