interface Props {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: string;
}

export default function SettingsInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-white/60">{label}</label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-black/30 border border-white/5 rounded-xl px-4 py-3 mt-1 text-base 
                   focus:outline-none focus:ring-2 focus:ring-white/40 
                   focus:border-blue-600/40 transition-all duration-200"
      />
    </div>
  );
}