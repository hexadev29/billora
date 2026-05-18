import { TrendingUp } from "lucide-react";
import StoreCardItem from "../components/StoreCardItem";

interface Store{
    name: string;
    sales: string;
    orders: number;
    growth: number;
}

interface Props{
    stores: Store[];
}

const StoreCardPanel = ({stores}: Props) => {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 min-h-[420px] max-h-[590px] flex flex-col">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <TrendingUp size={20} className="text-green-500" />
                <h3 className="text-lg font-semibold text-white">
                    Store Performance
                </h3>
            </div>

            <div className=" flex-1 overflow-y-auto space-y-4 hide-scrollbar overscroll-contain">
                {stores.length === 0 ? (
                    <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-6 text-center text-sm text-white/40">
                        No store performance data is available yet.
                    </div>
                ) : (
                    stores.map((store, index) => (
                        <StoreCardItem
                            key={index}
                            name={store.name}
                            sales={store.sales}
                            orders={store.orders}
                            growth={store.growth}
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export default StoreCardPanel;
