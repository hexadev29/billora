interface Props {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function ChartCard({ title, icon, children }: Props) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 min-h-96 flex flex-col">
      <div className="flex items-center gap-3 text-white font-semibold mb-4">
        {icon}
        <p className="text-lg">{title}</p>
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}