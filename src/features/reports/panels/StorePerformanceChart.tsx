import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Sector,
  type PieSectorDataItem,
} from "recharts";
import StorePerformanceTooltip from "../components/StorePerformanceTooltip";
import type { ComponentType } from "react";
import { type ReportStorePerformancePoint } from "../hooks/useReports";

interface StorePerformanceChartProps {
  data: ReportStorePerformancePoint[];
}

type PieWithActiveShapeProps = React.ComponentProps<typeof Pie> & {
  activeIndex?: number;
  activeShape?: (props: PieSectorDataItem) => React.ReactElement;
};

const PieWithActiveShape = Pie as unknown as ComponentType<PieWithActiveShapeProps>;

const COLORS = ["#3B82F6", "#22C55E", "#F59E0B"];
const SLICE_BORDER = "#2B2B2B";

function ActiveSlice(props: PieSectorDataItem) {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={innerRadius}
      outerRadius={outerRadius + 10}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
      stroke={SLICE_BORDER}
      strokeWidth={2}
    />
  );
}

export default function StorePerformanceChart({ data }: StorePerformanceChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  return (
    <div className="h-full flex items-center gap-10 px-2 py-2">
      <div className="flex-1 h-full min-h-0 pr-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip cursor={false} content={<StorePerformanceTooltip total={total} />} />
            <PieWithActiveShape
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={0}
              outerRadius="82%"
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              paddingAngle={0}
              labelLine={false}
              activeIndex={activeIndex}
              activeShape={ActiveSlice}
              onMouseEnter={(_payload: unknown, index: number) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(-1)}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                  stroke={SLICE_BORDER}
                  strokeWidth={2}
                />
              ))}
            </PieWithActiveShape>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="w-52 space-y-5 pl-2">
        {data.map((item, index) => {
          const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={item.name} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-white/90 font-medium truncate">{item.name}</span>
              </div>
              <span className="text-white/60 font-semibold tabular-nums whitespace-nowrap">
                {percent}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}