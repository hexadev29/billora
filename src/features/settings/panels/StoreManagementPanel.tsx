import { Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SettingsCard from "../components/SettingsCard";
import StoreItem from "../components/StoreItem";

interface StoreInfo {
  id: string;
  name: string;
  type: string;
}

interface StoreManagementPanelProps {
  stores: StoreInfo[];
  isLoading?: boolean;
  error?: string | null;
  onAddStore: () => void;
  onEditStore: (storeId: string) => void;
}

export default function StoreManagementPanel({ stores, isLoading, error, onEditStore }: StoreManagementPanelProps) {
  const navigate = useNavigate();

  return (
    <SettingsCard
      title="Store Management"
      icon={<Store size={18} className="text-blue-500" />}
      action={
        <button
          onClick={() => navigate("/app/settings/add-store")}
          className="bg-white/90 text-black px-4 py-2 rounded-xl text-base hover:bg-white/70"
        >
          Add Store
        </button>
      }
    >
      {isLoading ? (
        <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-white/40">
          Loading stores...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-5 text-sm text-red-200">
          {error}
        </div>
      ) : stores.length === 0 ? (
        <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-white/40">
          No stores available yet.
        </div>
      ) : (
        stores.map((store) => (
          <StoreItem key={store.id} name={store.name} type={store.type} onEdit={() => onEditStore(store.id)} />
        ))
      )}
    </SettingsCard>
  );
}
