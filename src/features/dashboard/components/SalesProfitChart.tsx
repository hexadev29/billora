import {
    XAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Area,
    AreaChart,
    YAxis,
} from "recharts";
import CustomTooltip from "./CustomToolTip";

interface SalesProfitPoint {
    name: string;
    sales: number;
    profit: number;
}

interface SalesProfitChartProps {
    data: SalesProfitPoint[];
    yAxisTicks: number[];
}

const SalesProfitChart = ({ data, yAxisTicks }: SalesProfitChartProps) => {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 min-h-105 max-h-130 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Sales & Profit Overview</h3>
                <div className="flex items-center gap-5 text-[#A6A6A6] text-2xl">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-[#1E90FF]" />
                        <span className="text-xl">Sales</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-[#00E676]" />
                        <span className="text-xl">Profit</span>
                    </div>
                </div>
            </div>
            <div className="w-full flex-1 min-h-0">
                <ResponsiveContainer>
                    <AreaChart data={data} margin={{ top: 10, right: 16, left: 6, bottom: 0 }}>

                        <defs>
                            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#1E90FF" stopOpacity={0.3} />
                                <stop offset="100%" stopColor="#1E90FF" stopOpacity={0} />
                            </linearGradient>

                            <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#00E676" stopOpacity={0.22} />
                                <stop offset="100%" stopColor="#00E676" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid stroke="#1E3A8A" strokeOpacity={0.4} strokeDasharray="2 4" vertical={true} />

                        <XAxis
                            dataKey="name"
                            stroke="#A6A6A6"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 14 }}
                        />

                        <YAxis
                            stroke="#A6A6A6"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 14 }}
                            ticks={yAxisTicks}
                            domain={[0, 30000]}
                            padding={{ bottom: 20 }}
                            tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
                            width={38}
                        />

                        <Tooltip
                            formatter={(value) => [`AED ${Number(value ?? 0).toLocaleString()}`, ""]}
                            labelStyle={{ color: "#E2E8F0" }}
                            contentStyle={{ backgroundColor: "#0F172A", border: "1px solid rgba(148,163,184,0.25)", borderRadius: "10px" }}
                            content={<CustomTooltip />}
                        />

                        <Area
                            type="monotone"
                            dataKey="sales"
                            stroke="#1E90FF"
                            strokeWidth={2.5}
                            fill="url(#salesGradient)"
                            dot={false}
                            activeDot={{ r: 5, fill: "#1E90FF", stroke: "#0B1220", strokeWidth: 2 }}
                        />

                        <Area
                            type="monotone"
                            dataKey="profit"
                            stroke="#00E676"
                            strokeWidth={2}
                            fill="url(#profitGradient)"
                            dot={false}
                            activeDot={{ r: 5, fill: "#00E676", stroke: "#0B1220", strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default SalesProfitChart;