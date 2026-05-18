import type { BannerState } from "../types/createInvoice.types";

export default function CreateInvoiceBanner({ banner }: { banner: BannerState }) {
  if (!banner) return null;

  return (
    <div className="border rounded-2xl px-5 py-4 bg-[#141414] border-white/5 text-white">
      <div className="text-sm text-white/80">{banner.text}</div>
    </div>
  );
}
