import InvoicesSummaryCard from "../components/InvoicesSummaryCard";
import { type Invoice } from "../../types/invoices.type";

interface Props {
    invoices: Invoice[];
}

function formatMoneyAED(value: number) {
    return `AED ${value.toLocaleString("en-AE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

const InvoicesSummaryPanel = ({ invoices }: Props) => {
    const totalSales = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
    const paidCount = invoices.filter((invoice) => invoice.status === "paid").length;
    const collectionRate = invoices.length > 0 ? (paidCount / invoices.length) * 100 : 0;

    return(
        <div className="grid grid-cols-4 gap-6">
            <InvoicesSummaryCard title="Total Invoices" value={invoices.length} highlightColor="text-white" />
            <InvoicesSummaryCard title="Total Sales" value={formatMoneyAED(totalSales)} highlightColor="text-white" />
            <InvoicesSummaryCard title="Paid Invoices" value={paidCount} highlightColor="text-[#29A356]" />
            <InvoicesSummaryCard title="Collection Rate" value={`${collectionRate.toFixed(1)}%`} highlightColor="text-[#3D6EF5]" />
        </div>
    )
}

export default InvoicesSummaryPanel;
