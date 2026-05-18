import { Building2 } from "lucide-react";

interface Props {
  name: string;
  type: string;
  onEdit?: () => void;
}

export default function StoreItem({
  name,
  type,
  onEdit,
}: Props) {
  return (
    <div className="flex justify-between items-center bg-black/30 border border-white/5 rounded-xl px-4 py-4 hover:border-white/10 transition">

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-black text-white/60 flex items-center justify-center rounded-lg">
          <Building2 size={18} />
        </div>

        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-white/50">{type}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">

        <button
          onClick={onEdit}
          className="text-base text-white/60 hover:text-white transition cursor-pointer"
        >
          Edit
        </button>
      </div>
    </div>
  );
}