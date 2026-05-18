interface Props{
    name: string;
    sku: string;
    units: number;
    min : number;
}

const LowStockItem = ({name, sku, units, min}: Props) => {
    const percentage = Math.min((units/min)*100, 100);
    const isCritical = units < min * 0.4;
    const color = isCritical ? "bg-red-500" : "bg-yellow-500";
    const textColor = isCritical ? "text-red-500" : "text-yellow-500";
    return (
        <div className="bg-[#191919] border border-white/5 rounded-xl p-4">
            {/* Top Row */}
            <div className="flex justify-between items-start">
                {/* Left Column */}
                <div>
                    <div>
                        <p className="text-white font-medium">{name}</p>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                        <p className="text-sm text-[#A6A6A6]">{sku}</p>
                    </div>
                </div>

                {/* Right Column */}
                <div className="text-right">
                    <p className={`font-medium ${textColor}`}>{units} units</p>
                    <p className="text-sm text-[#A6A6A6] mt-1">Min: {min}</p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-[#292929] rounded-full mt-4">
                <div className={`h-2 rounded-full ${color}`} style={{width: `${percentage}%`}}></div>
            </div>
        </div>
    )
}

export default LowStockItem;