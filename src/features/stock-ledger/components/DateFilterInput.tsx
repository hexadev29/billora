import { CalendarDays } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";

interface DateFilterInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function parseIsoDate(value: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) {
    return undefined;
  }

  return new Date(year, month - 1, day);
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(value: string, placeholder: string): string {
  const date = parseIsoDate(value);
  if (!date) {
    return placeholder;
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export default function DateFilterInput({
  value,
  onChange,
  placeholder = "dd-mm-yyyy",
}: DateFilterInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const selectedDate = useMemo(() => parseIsoDate(value), [value]);
  const label = formatDisplayDate(value, placeholder);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!wrapperRef.current) {
        return;
      }

      if (!wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="min-w-40 bg-black/40 border border-white/5 rounded-xl px-4 h-11 text-sm text-white/80 flex items-center justify-between gap-3 hover:border-white/15 hover:bg-black/50 transition-all"
      >
        <span className={selectedDate ? "text-white/90 font-medium" : "text-white/45"}>{label}</span>
        <span className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
          <CalendarDays size={14} className="text-white/65" />
        </span>
      </button>

      {isOpen ? (
        <div className="absolute right-0 top-full mt-2 z-50 w-72 bg-[#141414] border border-white/10 rounded-2xl p-3 shadow-2xl">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              if (date) {
                onChange(formatIsoDate(date));
                setIsOpen(false);
              }
            }}
            showOutsideDays
            classNames={{
              root: "text-white w-full",
              month: "w-full space-y-2",
              caption: "flex items-center justify-between px-1 pb-2 mb-1 border-b border-white/5",
              caption_label: "text-base font-semibold text-white tracking-tight",
              nav: "flex items-center gap-1",
              button_previous: "w-7 h-7 rounded-md bg-white border border-white text-black hover:bg-white/90 transition-all flex items-center justify-center",
              button_next: "w-7 h-7 rounded-md bg-white border border-white text-black hover:bg-white/90 transition-all flex items-center justify-center",
              month_grid: "w-full border-separate border-spacing-y-1",
              weekdays: "grid grid-cols-7 gap-1 px-1",
              weekday: "text-[11px] font-medium text-white/45 text-center",
              week: "grid grid-cols-7 gap-1 px-1",
              day: "h-9 w-9",
              day_button:
                "h-9 w-9 rounded-xl border border-white/10 text-sm text-white/85 hover:bg-white/10 hover:border-white/20 transition-all",
              selected: "[&>button]:!bg-white [&>button]:!text-black [&>button]:!rounded-xl [&>button]:font-semibold",
              today: "[&>button]:ring-1 [&>button]:ring-white/30 [&>button]:rounded-xl",
              outside: "text-white/25",
              disabled: "text-white/20",
            }}
          />

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/5 pt-2">
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-sm text-white/60 hover:text-white transition-all"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => onChange(formatIsoDate(new Date()))}
              className="text-sm text-white/60 hover:text-white transition-all"
            >
              Today
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
