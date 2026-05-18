import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const OrderHeaders = () => {
    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Purchase Orders
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Manage supplier orders and deliveries
                </p>
            </div>

            <div className="flex items-center gap-3">
            <Link to="/app/purchase-orders/create" className="flex items-center gap-2 bg-white/90 text-black hover:bg-white/50 px-4 py-2 rounded-xl text-base transition-all">
                    <Plus size={16} />
                    Create Purchase Order
                </Link>
            </div>
        </div>
    )
}

export default OrderHeaders;
