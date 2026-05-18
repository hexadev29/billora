import { type LucideIcon } from "lucide-react";
import AppSelect from "@/shared/components/AppSelect";

interface Option{
    label: string;
    value: string;
}

interface Props{
    value: string;
    options: Option[];
    onChange: (value: string) => void;
    placeholder?: string;
    icon?: LucideIcon;
}

export default function SettingsSelect({ value, options, onChange, placeholder, icon: Icon }: Props) {
    return <AppSelect value={value} options={options} onChange={onChange} placeholder={placeholder} icon={Icon} className="w-full" searchable={false} />;
}
