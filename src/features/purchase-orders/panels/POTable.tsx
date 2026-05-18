import { type PurchaseOrder } from "../../types/po.type";
import PORow from "./PORow";

interface Props {
  data: PurchaseOrder[];
  totalOrders: number;
  deletingPONumber: string | null;
  onDeleteOrder: (order: PurchaseOrder) => void;
}

export default function POTable({
  data,
  totalOrders,
  deletingPONumber,
  onDeleteOrder,
}: Props) {
    return (
        <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden">

            {/* Header */}
            <div className="
                grid
                grid-cols-[1.2fr_2fr_1.8fr_0.8fr_1.2fr_1.2fr_1fr_0.8fr]
                px-6 py-4
                bg-black/40
                text-white/50
                text-sm
                border-b border-white/5
            ">
                <div>PO Number</div>
                <div>Supplier</div>
                <div>Products</div>
                <div className="text-right">Items</div>
                <div className="text-right pr-4">Total (AED)</div>
                <div className="pl-4">Expected</div>
                <div>Status</div>
                <div className="text-center">Actions</div>
            </div>

            {data.map((order) => (
                <PORow
                  key={order.id}
                  order={order}
                  isDeleting={deletingPONumber === order.poNumber}
                  onDeleteOrder={() => onDeleteOrder(order)}
                />
            ))}

            <div className="border-t border-white/5 px-5 py-4 flex items-center justify-between">
                {/*Left*/}
                <div className="text-sm text-white/50">Showing {data.length} of {totalOrders} Orders</div>

                {/*Right Pagination*/}
                <div className="flex items-center gap-3">
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Previous</div>
                    <button className="w-8 h-8 rounded-lg bg-white/90 text-black text-sm flex items-center justify-center cursor-pointer">1</button>
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Next</div>
                </div>
            </div>

        </div>
    );
}
