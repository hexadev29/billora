import POSummaryCard from "../components/POSummaryCard";
import { type PurchaseOrder } from "../../types/po.type";

interface Props {
    orders: PurchaseOrder[];
}

function formatMoneyAED(value: number) {
    return `AED ${value.toLocaleString("en-AE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

const POSummaryPanel = ({ orders }: Props) => {
    const pendingOrders = orders.filter((order) => order.status === "pending");
    const pendingValue = pendingOrders.reduce((sum, order) => sum + order.total, 0);
    const totalValue = orders.reduce((sum, order) => sum + order.total, 0);
    const activeSuppliers = new Set(orders.map((order) => order.supplier)).size;

    return(
        <div className="grid grid-cols-3 gap-6">
            <POSummaryCard title="Pending Orders" value={pendingOrders.length} sub={`${formatMoneyAED(pendingValue)} total`} highlightColor="text-[#D18C15]" />
            <POSummaryCard title="Total Orders" value={formatMoneyAED(totalValue)} sub={`${orders.length} orders`} highlightColor="text-white" />
            <POSummaryCard title="Active Suppliers" value={activeSuppliers} sub="Companies" highlightColor="text-[#3D6EF5]" />
        </div>
    )
}

export default POSummaryPanel;
