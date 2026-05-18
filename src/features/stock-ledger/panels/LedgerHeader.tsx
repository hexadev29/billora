import { useRef } from "react";
import { Upload, Plus, Download } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
    onExportCsv: () => void;
    onImportCsv: (file: File) => void;
    isImporting?: boolean;
}

const LedgerHeader = ({ onExportCsv, onImportCsv, isImporting }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Stock Ledger
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Track all stock movements across stores
                </p>
            </div>

            <div className="flex items-center gap-3">
                <button onClick={onExportCsv} className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all">
                    <Download size={16} />
                    Export CSV
                </button>
                <button
                    onClick={() => inputRef.current?.click()}
                    className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
                >
                    <Upload size={16} />
                    {isImporting ? "Importing..." : "Import CSV"}
                </button>
                <input
                    ref={inputRef}
                    type="file"
                    accept=".csv,text/csv"
                    hidden
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                            onImportCsv(file);
                        }
                        event.target.value = "";
                    }}
                />

            <Link to="/app/stock-ledger/add" className="flex items-center gap-2 bg-white/90 text-black hover:bg-white/50 px-4 py-2 rounded-xl text-base transition-all">
                    <Plus size={20} />
                    Add Entry
                </Link>
            </div>
        </div>
    )
}

export default LedgerHeader;
