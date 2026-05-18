import {type StockItem } from "../../types/stock.type";
import StatusBadge from "../components/StatusBadge";
import CategoryBadge from "../../products/components/CategoryBadge";
import { Box } from "lucide-react";

interface Props {
    item: StockItem;
}

export default function SummaryRow({ item }: Props) {
    const stockValue = item.available * item.price;
    const isCritical = item.available <= item.threshold;

    return(
        <tr className="hover:bg-white/5 transition duration-200">
            {/* Product Code + Icon */}
            <td className="px-6 py-5 align-middle">
                <div className="flex items-center gap-4">
                    {/* Product Icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCritical ? 'bg-red-500/10 text-red-400' : 'bg-black text-white/60'}`}>
                        <Box size={18} />
                    </div>

                    {/* Product Code */}
                    <span className="font-semibold text-[#878787] cursor-pointer">{item.productCode}</span>
                </div>
            </td>

            {/* Product Name */}
            <td className="px-6 py-5 text-white font-semibold text-base align-middle">{item.productName}</td>

            {/* Category */}
            <td className="px-6 py-5 align-middle">
                <CategoryBadge label={item.category} />
            </td>

            {/* Available Quantity */}
            <td className={`px-6 py-5 text-center font-semibold align-middle text-base ${isCritical ? 'text-[#d30404]' : 'text-white'}`}>
                {item.available}
            </td>

            {/* Reserved Quantity */}
            <td className="px-6 py-5 text-white/60 text-base text-center align-middle">
                {item.reserved}
            </td>

            {/* Stock Value */}
            <td className="px-6 py-5 text-right font-bold text-base text-white align-middle">
                {stockValue.toLocaleString("en-AE")}
            </td>

            {/* Status */}
            <td className="px-6 py-5 align-middle text-center">
                <StatusBadge available={item.available} threshold={item.threshold} />
            </td>
        </tr>
    )
}