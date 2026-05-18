import { type LedgerEntry } from "../../types/ledger.type";
import MovementBadge from "../components/MovementBadge";
import QuantityCell from "../components/QuantityCell";

interface Props {
    entry: LedgerEntry;
}

export default function LedgerRow({ entry }: Props) {
    return(
        <tr className="hover:bg-white/5 transition duration-200">
            <td className="px-6 py-4 text-white/60">{entry.date}</td>
            <td className="px-6 py-4 text-[#878787] font-semibold cursor-pointer">{entry.productCode}</td>
            <td className="px-6 py-4 text-white font-semibold text-base">{entry.productName}</td>
            <td className="px-6 py-4">
                <MovementBadge type={entry.movementType} />
            </td>

            <td className="px-6 py-4 text-right">
                <QuantityCell value={entry.quantity} />
            </td>

            <td className="px-6 py-4 text-white/60">{entry.reference}</td>
            <td className="px-6 py-4 text-white font-semibold">{entry.store}</td>
        </tr>
    )
}