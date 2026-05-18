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
}

export default function SelectInput({ value, options, onChange, placeholder }: Props) {
    return <AppSelect value={value} options={options} onChange={onChange} placeholder={placeholder} className="w-44" searchable={false} />;
}
