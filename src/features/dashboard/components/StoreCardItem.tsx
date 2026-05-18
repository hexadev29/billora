import { TrendingUp, TrendingDown } from "lucide-react";

interface Props{
    name: string;
    sales: string;
    orders: number;
    growth: number;
}

const StoreCardItem = ({ name, sales, orders, growth }: Props) => {
    const isPositive = growth >= 0;

    return(
        <div className="rounded-xl p-5 transition-all duration-200 border border-white/5 bg-[#191919]"
        >
            <div className="flex justify-between items-start">
                {/* Left Section */}
                <div>
                    <p className="text-white font-medium">
                        {name}
                    </p>
                    <p className="text-2xl font-semibold text-white mt-3">
                        {sales}
                    </p>

                    <p className="text-sm text-[#A6A6A6]">
                        Monthly Sales
                    </p>
                </div>

                {/* Right Section */}
                <div className="text-right">
                    <div className={`flex items-center justify-end gap-1 text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}>
                        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {isPositive ? `${growth}%` : `${Math.abs(growth)}%`}
                    </div>

                    <p className="text-lg font-semibold text-white mt-6">
                        {orders}
                    </p>

                    <p className="text-sm text-[#A6A6A6]">Orders</p>
                </div>
            </div>
        </div>
    )
}

export default StoreCardItem;