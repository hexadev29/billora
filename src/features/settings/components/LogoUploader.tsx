import { Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  logoUrl?: string | null;
  onFileSelect?: (file: File) => void;
  onRemove?: () => void;
  isRemoving?: boolean;
}

export default function LogoUploader({ logoUrl, onFileSelect, onRemove, isRemoving = false }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    setPreview(logoUrl ?? null);
  }, [logoUrl]);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onFileSelect?.(file);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm text-white/60">Company Logo</label>
        {preview ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onRemove?.();
            }}
            disabled={isRemoving}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 size={14} />
            {isRemoving ? "Removing..." : "Remove Logo"}
          </button>
        ) : null}
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        className="border border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer 
                   hover:border-white/20 transition bg-black/30 mt-1"
      >
        {preview ? (
          <div className="space-y-3">
            <img
              src={preview}
              alt="Logo Preview"
              className="mx-auto max-h-32 object-contain"
            />
            <p className="text-xs text-white/40">
              Click anywhere here to replace the current logo
            </p>
          </div>
        ) : (
          <>
            <Upload className="mx-auto mb-3 text-white/40" />
            <p className="text-sm text-white/60">
              Click to upload logo
            </p>
            <p className="text-xs text-white/40 mt-1">
              PNG, JPG up to 2MB
            </p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
