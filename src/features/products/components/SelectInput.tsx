import AppSelect from "@/shared/components/AppSelect";

interface Option {
    label: string;
    value: string;
}

interface Props {
    value: string;
    options: Option[];
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    allowCreate?: boolean;
}

export default function SelectInput({
    value,
    options,
    onChange,
    placeholder,
    className = "w-full",
    allowCreate = false,
}: Props) {
    return (
        <AppSelect
            value={value}
            options={options}
            onChange={onChange}
            placeholder={placeholder}
            className={className}
            searchable
            allowCreate={allowCreate}
        />
    );
}
