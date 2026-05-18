import { type PurchaseOrder } from "../../types/po.type";
import { Eye, Building2, Printer, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { exportPurchaseOrderPdf } from "../../documents/pdf/exportDocuments";

interface Props {
  order: PurchaseOrder;
  isDeleting: boolean;
  onDeleteOrder: () => void;
}

export default function PORow({ order, isDeleting, onDeleteOrder }: Props) {
  const navigate = useNavigate();
  const statusColor =
    order.status === "pending"
      ? "bg-yellow-500/10 text-yellow-400"
      : "bg-green-500/10 text-green-400";

  return (
    <div
      className="
        grid
        grid-cols-[1.2fr_2fr_1.8fr_0.8fr_1.2fr_1.2fr_1fr_0.8fr]
        items-center
        px-6 py-5
        border-b border-white/5
        hover:bg-white/5
        transition
      "
    >

      {/* PO Number */}
      <div className="text-[#878787] font-medium cursor-pointer">
        {order.poNumber}
      </div>

      {/* Supplier WITH ICON */}
      <div className="flex items-center gap-4">

        <div className="
          w-10 h-10
          rounded-xl
          bg-black
          border border-none
          flex items-center justify-center
          shrink-0
        ">
          <Building2 size={20} className="text-white/60" />
        </div>

        <span className="font-medium text-white truncate">
          {order.supplier}
        </span>

      </div>

      {/* Products */}
      <div className="text-white/60 text-sm truncate">
        {order.products.join(" / ")}
      </div>

      {/* Items */}
      <div className="text-right font-semibold">
        {order.items}
      </div>

      {/* Total */}
      <div className="text-right font-semibold pr-5">
        AED {order.total.toLocaleString("en-AE", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>

      {/* Expected */}
      <div className="text-white/60 pl-5">
        {order.expected}
      </div>

      {/* Status */}
      <div>
        <span className={`px-3 py-1 rounded-full text-xs ${statusColor}`}>
          {order.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4 text-white/60">
        <button type="button" onClick={() => navigate(`/app/purchase-orders/${order.poNumber}`)} className="hover:text-white cursor-pointer transition">
          <Eye size={18} />
        </button>
        <button
          type="button"
          onClick={() => {
            void exportPurchaseOrderPdf(order.poNumber);
          }}
          className="hover:text-white cursor-pointer transition"
          aria-label={`Download ${order.poNumber} PDF`}
        >
          <Printer size={18} />
        </button>
        <button
          type="button"
          onClick={onDeleteOrder}
          disabled={isDeleting}
          className="hover:text-red-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={`Delete ${order.poNumber}`}
        >
          <Trash2 size={18} />
        </button>
      </div>

    </div>
  );
}
