import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

export interface AppSelectOption {
    label: string;
    value: string;
}

interface AppSelectProps {
    value: string;
    options: AppSelectOption[];
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    icon?: LucideIcon;
    searchable?: boolean;
    searchPlaceholder?: string;
    disabled?: boolean;
    allowCreate?: boolean;
}

export default function AppSelect({
    value,
    options,
    onChange,
    placeholder,
    className = "w-full",
    icon: Icon,
    searchable = true,
    searchPlaceholder = "Search...",
    disabled = false,
    allowCreate = false,
}: AppSelectProps) {
    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(false);
    const [query, setQuery] = useState("");
    const ref = useRef<HTMLDivElement>(null);

    const selected = options.find((opt) => opt.value === value);

    const filteredOptions = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        if (!normalized || !searchable) return options;

        return options.filter((opt) => {
            return (
                opt.label.toLowerCase().includes(normalized) ||
                opt.value.toLowerCase().includes(normalized)
            );
        });
    }, [options, query, searchable]);

    const trimmedQuery = query.trim();

    const createOption = useMemo(() => {
        if (!allowCreate || !searchable || !trimmedQuery) {
            return null;
        }

        const alreadyExists = options.some((opt) => {
            return (
                opt.label.trim().toLowerCase() === trimmedQuery.toLowerCase() ||
                opt.value.trim().toLowerCase() === trimmedQuery.toLowerCase()
            );
        });

        if (alreadyExists) {
            return null;
        }

        return {
            label: `Add "${trimmedQuery}"`,
            value: trimmedQuery,
        };
    }, [allowCreate, searchable, trimmedQuery, options]);

    const closeMenu = useCallback(() => {
        setOpen(false);
        setQuery("");
        window.setTimeout(() => setVisible(false), 150);
    }, []);

    const openMenu = useCallback(() => {
        if (disabled) return;
        setVisible(true);
        window.requestAnimationFrame(() => setOpen(true));
    }, [disabled]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                closeMenu();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [closeMenu]);

    return (
        <div ref={ref} className={`relative ${className}`}>
            <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                disabled={disabled}
                className={
                    "w-full bg-black/40 border border-none rounded-xl h-11 px-4 flex items-center justify-between text-sm text-white/90 hover:text-white hover:border-white/15 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 " +
                    (disabled ? "opacity-50 cursor-not-allowed" : "")
                }
                onClick={() => {
                    if (open) {
                        closeMenu();
                    } else {
                        openMenu();
                    }
                }}
            >
                <span className="flex items-center gap-2 min-w-0">
                    {Icon ? <Icon className="h-4 w-4 text-white/40 shrink-0" aria-hidden /> : null}
                    <span className="truncate">
                        {selected ? selected.label : value || placeholder || "Select"}
                    </span>
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>

            {visible && (
                <div
                    role="listbox"
                    className={`absolute top-full mt-2 w-full rounded-xl border border-white/10 bg-[#141414] shadow-lg z-50 p-2 origin-top transition duration-150 ease-out ${
                        open
                            ? "opacity-100 scale-100 translate-y-0"
                            : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                    }`}
                >
                    {searchable && (
                        <div className="px-1 pb-2">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={searchPlaceholder}
                                className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/20"
                            />
                        </div>
                    )}

                    <div className="max-h-52 overflow-y-auto px-1">
                        {createOption ? (
                            <button
                                type="button"
                                onClick={() => {
                                    onChange(createOption.value);
                                    closeMenu();
                                }}
                                className="w-full rounded-lg px-3 py-2 mb-1 text-sm transition text-left text-white border border-dashed border-white/15 hover:text-black hover:bg-white/90"
                            >
                                <span className="block truncate">{createOption.label}</span>
                            </button>
                        ) : null}

                        {filteredOptions.length === 0 ? (
                            createOption ? null : <div className="px-3 py-2 text-sm text-white/50">No results</div>
                        ) : (
                            filteredOptions.map((opt) => {
                                const isSelected = opt.value === value;
                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        onClick={() => {
                                            onChange(opt.value);
                                            closeMenu();
                                        }}
                                        className={`w-full rounded-lg px-3 py-2 mb-1 text-sm transition text-left ${
                                            isSelected
                                                ? "bg-white/90 text-black"
                                                : "text-white hover:text-black hover:bg-white/90"
                                        }`}
                                    >
                                        <span className="block truncate">{opt.label}</span>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
