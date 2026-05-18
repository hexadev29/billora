interface Props {
  label: string;
  description?: string;
  enabled: boolean;
  onChange?: (value: boolean) => void;
}

export default function SettingsToggle({
  label,
  description,
  enabled,
  onChange,
}: Props) {
  return (
    <div className="flex justify-between items-center bg-black/30 border border-white/5 rounded-xl px-4 py-3">

      <div>
        <p className="font-medium">{label}</p>
        {description && (
          <p className="text-sm text-white/50">{description}</p>
        )}
      </div>

      <button
        onClick={() => onChange?.(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
          enabled ? "bg-white" : "bg-white/10"
        }`}
      >
        <div
          className={`absolute top-1 left-1 w-4 h-4 bg-black rounded-full transition-all duration-300 ${
            enabled ? "translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
}