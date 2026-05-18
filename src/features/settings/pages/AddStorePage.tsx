import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Building2,
    CheckCircle2,
    Clock,
    CreditCard,
    Hash,
    Info,
    Loader2,
    Mail,
    MapPin,
    Phone,
    Settings,
    Store,
    User,
} from "lucide-react";
import {
    useAddStoreForm,
    STORE_TYPE_OPTIONS,
    STORE_STATUS_OPTIONS,
    UAE_CITIES,
} from "../hooks/useAddStoreForm";
import AppSelect from "@/shared/components/AppSelect";

const inputBase =
    "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15 transition";

const labelBase = "text-sm text-white/70 font-medium";

function Panel({title, subtitle, icon, children}: { title: string; subtitle?: string; icon: ReactNode; children: ReactNode }) {
    return (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shrink-0">
                    {icon}
                </div>
                <div>
                    <div className="text-base font-semibold text-white">{title}</div>
                    {subtitle && <div className="text-xs text-white/40 mt-0.5">{subtitle}</div>}
                </div>
            </div>
            {children}
        </div>
    );
}

function CheckRow({ ok, label }: { ok: boolean; label: string }) {
    return (
        <div className={`flex items-center gap-2 text-xs ${ok ? "text-white/70" : "text-white/30"}`}>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${ok ? "border-white/40 bg-white/10" : "border-white/10"}`}>
                {ok && <div className="w-2 h-2 rounded-full bg-white/70" />}
            </div>
            {label}
        </div>
    );
}

export default function AddStorePage() {
    const navigate = useNavigate();
    const { storeId } = useParams<{ storeId: string }>();
    const {
        storeName, setStoreName,
        storeCode, setStoreCode,
        storeType, setStoreType,
        status, setStatus,
        addressLine1, setAddressLine1,
        addressLine2, setAddressLine2,
        city, setCity,
        country, setCountry,
        poBox, setPoBox,
        googleMapsLink, setGoogleMapsLink,
        phone, setPhone,
        email, setEmail,
        managerName, setManagerName,
        managerPhone, setManagerPhone,
        openTime, setOpenTime,
        closeTime, setCloseTime,
        workingDays, toggleDay,
        currency, setCurrency,
        vatRegistered, setVatRegistered,
        vatNumber, setVatNumber,
        notes, setNotes,
        DAYS,
        checks,
        canSave,
        isSaving,
        isEditing,
        isLoadingStore,
        banner,
        onSave,
    } = useAddStoreForm(storeId);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-6 flex-wrap">
                <div>
                    <h1 className="text-3xl font-bold text-white">{isEditing ? "Edit Store" : "Add Store"}</h1>
                    <p className="text-[#878787] font-semibold mt-1">
                        {isEditing
                            ? "Update store location, contact, operating hours, and billing details"
                            : "Register a new store location with contact, operating hours, and billing details"}
                    </p>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-sm transition-all"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>
                    <button
                    onClick={() => navigate("/app/settings")}
                        className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-sm transition-all"
                    >
                        <Settings size={16} />
                        Settings
                    </button>
                    <button
                        onClick={onSave}
                        disabled={!canSave}
                        className={
                            "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all " +
                            (canSave
                                ? "bg-white/90 text-black hover:bg-white/60"
                                : "bg-white/10 text-white/40 cursor-not-allowed")
                        }
                    >
                        {isSaving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                        {isSaving ? "Saving..." : (isEditing ? "Update Store" : "Save Store")}
                    </button>
                </div>
            </div>

            {isLoadingStore && (
                <div className="bg-[#141414] border border-white/5 rounded-2xl px-5 py-4 text-sm text-white/70">
                    Loading store details...
                </div>
            )}

            {/* Banner */}
            {banner && (
                <div className={`border rounded-2xl px-5 py-4 ${banner.type === "success" ? "bg-white/5 border-white/10" : "bg-red-950/30 border-red-500/20"}`}>
                    <div className="text-sm text-white/80">{banner.text}</div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Left — main form */}
                <div className="xl:col-span-2 space-y-6">

                    {/* Identity */}
                    <Panel
                        title="Store Identity"
                        subtitle="Basic info that identifies this store across the system"
                        icon={<Store size={18} className="text-white/60" />}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2 space-y-1.5">
                                <label className={labelBase}>Store Name *</label>
                                <input
                                    value={storeName}
                                    onChange={(e) => setStoreName(e.target.value)}
                                    className={inputBase}
                                    placeholder="e.g. Dubai Marina Branch"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Store Code / ID *</label>
                                <div className="relative">
                                    <Hash size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                                    <input
                                        value={storeCode}
                                        onChange={(e) => setStoreCode(e.target.value.toUpperCase())}
                                        className={inputBase + " pl-9"}
                                        placeholder="e.g. STR-004"
                                    />
                                </div>
                                <div className="text-xs text-white/30">Unique short code used in invoices and reports</div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Store Type</label>
                                <AppSelect
                                    value={storeType}
                                    onChange={(next) => setStoreType(next as never)}
                                    options={STORE_TYPE_OPTIONS}
                                    className="w-full"
                                    searchable={false}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Status</label>
                                <AppSelect
                                    value={status}
                                    onChange={(next) => setStatus(next as never)}
                                    options={STORE_STATUS_OPTIONS}
                                    className="w-full"
                                    searchable={false}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Currency</label>
                                <input
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                    className={inputBase}
                                    placeholder="AED"
                                />
                            </div>
                        </div>
                    </Panel>

                    {/* Location */}
                    <Panel
                        title="Location"
                        subtitle="Physical address and mapping info"
                        icon={<MapPin size={18} className="text-white/60" />}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2 space-y-1.5">
                                <label className={labelBase}>Address Line 1 *</label>
                                <input
                                    value={addressLine1}
                                    onChange={(e) => setAddressLine1(e.target.value)}
                                    className={inputBase}
                                    placeholder="Shop / Unit number, Building name, Street"
                                />
                            </div>

                            <div className="sm:col-span-2 space-y-1.5">
                                <label className={labelBase}>Address Line 2</label>
                                <input
                                    value={addressLine2}
                                    onChange={(e) => setAddressLine2(e.target.value)}
                                    className={inputBase}
                                    placeholder="Near landmark, Area / District"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>City *</label>
                                <AppSelect
                                    value={city}
                                    onChange={setCity}
                                    options={[
                                        ...UAE_CITIES.map((c) => ({ label: c, value: c })),
                                        { label: "Other", value: "Other" },
                                    ]}
                                    className="w-full"
                                    searchable
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Country</label>
                                <input
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                    className={inputBase}
                                    placeholder="UAE"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>P.O. Box</label>
                                <input
                                    value={poBox}
                                    onChange={(e) => setPoBox(e.target.value)}
                                    className={inputBase}
                                    placeholder="P.O. Box 12345"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Google Maps Link</label>
                                <input
                                    value={googleMapsLink}
                                    onChange={(e) => setGoogleMapsLink(e.target.value)}
                                    className={inputBase}
                                    placeholder="https://maps.google.com/..."
                                />
                            </div>
                        </div>
                    </Panel>

                    {/* Contact */}
                    <Panel
                        title="Contact Information"
                        subtitle="How to reach this store and its manager"
                        icon={<Phone size={18} className="text-white/60" />}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className={labelBase}>Store Phone *</label>
                                <div className="relative">
                                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                                    <input
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className={inputBase + " pl-9"}
                                        placeholder="+971 4 123 4567"
                                        inputMode="tel"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Store Email</label>
                                <div className="relative">
                                    <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                                    <input
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={inputBase + " pl-9"}
                                        placeholder="store@company.com"
                                        inputMode="email"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Manager Name</label>
                                <div className="relative">
                                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                                    <input
                                        value={managerName}
                                        onChange={(e) => setManagerName(e.target.value)}
                                        className={inputBase + " pl-9"}
                                        placeholder="Full name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelBase}>Manager Phone</label>
                                <div className="relative">
                                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                                    <input
                                        value={managerPhone}
                                        onChange={(e) => setManagerPhone(e.target.value)}
                                        className={inputBase + " pl-9"}
                                        placeholder="+971 50 123 4567"
                                        inputMode="tel"
                                    />
                                </div>
                            </div>
                        </div>
                    </Panel>

                    {/* Operations */}
                    <Panel
                        title="Operating Hours & Days"
                        subtitle="When this store is open for business"
                        icon={<Clock size={18} className="text-white/60" />}
                    >
                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className={labelBase}>Opening Time</label>
                                    <input
                                        type="time"
                                        value={openTime}
                                        onChange={(e) => setOpenTime(e.target.value)}
                                        className={inputBase}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className={labelBase}>Closing Time</label>
                                    <input
                                        type="time"
                                        value={closeTime}
                                        onChange={(e) => setCloseTime(e.target.value)}
                                        className={inputBase}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className={labelBase}>Working Days</label>
                                <div className="flex flex-wrap gap-2">
                                    {DAYS.map((day) => {
                                        const active = workingDays.includes(day);
                                        return (
                                            <button
                                                key={day}
                                                type="button"
                                                onClick={() => toggleDay(day)}
                                                className={
                                                    "px-4 py-2 rounded-xl text-xs font-semibold border transition-all " +
                                                    (active
                                                        ? "bg-white/90 text-black border-white/20"
                                                        : "bg-[#171717] text-white/40 border-white/5 hover:border-white/10")
                                                }
                                            >
                                                {day}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </Panel>

                    {/* VAT / Billing */}
                    <Panel
                        title="VAT & Billing"
                        subtitle="Tax registration and billing configuration"
                        icon={<CreditCard size={18} className="text-white/60" />}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between bg-black/30 border border-white/5 rounded-xl px-4 py-3">
                                <div>
                                    <div className="text-sm font-medium text-white">VAT Registered</div>
                                    <div className="text-xs text-white/40 mt-0.5">Enable if this store has a VAT registration number</div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setVatRegistered((v) => !v)}
                                    className={
                                        "w-11 h-6 rounded-full border transition-all relative " +
                                        (vatRegistered ? "bg-white/80 border-white/20" : "bg-white/5 border-white/10")
                                    }
                                >
                                    <span
                                        className={
                                            "absolute top-0.5 w-5 h-5 rounded-full transition-all " +
                                            (vatRegistered ? "left-5.5 bg-black" : "left-0.5 bg-white/30")
                                        }
                                    />
                                </button>
                            </div>

                            {vatRegistered && (
                                <div className="space-y-1.5">
                                    <label className={labelBase}>VAT Number</label>
                                    <input
                                        value={vatNumber}
                                        onChange={(e) => setVatNumber(e.target.value)}
                                        className={inputBase}
                                        placeholder="100123456700003"
                                    />
                                </div>
                            )}
                        </div>
                    </Panel>

                    {/* Notes */}
                    <Panel
                        title="Internal Notes"
                        subtitle="Any additional information for internal reference"
                        icon={<Info size={18} className="text-white/60" />}
                    >
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={4}
                            className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/15 resize-none transition"
                            placeholder="e.g. Special operating instructions, escalation contacts, lease expiry..."
                        />
                    </Panel>
                </div>

                {/* Right sidebar */}
                <div className="space-y-6">

                    {/* Store preview card */}
                    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-4">
                        <div className="text-xs text-white/40 font-semibold tracking-widest">STORE PREVIEW</div>

                        <div className="flex items-start gap-3">
                            <div className="w-11 h-11 rounded-xl bg-black border border-white/5 flex items-center justify-center shrink-0">
                                <Building2 size={20} className="text-white/50" />
                            </div>
                            <div className="min-w-0">
                                <div className="font-semibold text-white truncate">
                                    {storeName.trim() || <span className="text-white/20">Store Name</span>}
                                </div>
                                <div className="text-xs text-white/40 mt-0.5">
                                    {STORE_TYPE_OPTIONS.find((o) => o.value === storeType)?.label}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2.5 pt-1">
                            <div className="flex items-start gap-2 text-xs text-white/50">
                                <Hash size={12} className="mt-0.5 shrink-0 text-white/25" />
                                <span className="font-mono">{storeCode.trim() || "—"}</span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-white/50">
                                <MapPin size={12} className="mt-0.5 shrink-0 text-white/25" />
                                <span>{[addressLine1, city].filter(Boolean).join(", ") || "—"}</span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-white/50">
                                <Phone size={12} className="mt-0.5 shrink-0 text-white/25" />
                                <span>{phone.trim() || "—"}</span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-white/50">
                                <Clock size={12} className="mt-0.5 shrink-0 text-white/25" />
                                <span>{openTime} – {closeTime}</span>
                            </div>
                        </div>

                        <div className="pt-1 flex flex-wrap gap-1.5">
                            {workingDays.map((d) => (
                                <span key={d} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-xs text-white/50">{d}</span>
                            ))}
                        </div>

                        <div className="pt-1">
                            <span className={
                                "px-2.5 py-1 rounded-lg text-xs font-medium border " +
                                (status === "active" ? "bg-white/5 border-white/10 text-white/70"
                                    : status === "coming_soon" ? "bg-white/5 border-white/5 text-white/40"
                                    : "bg-red-950/30 border-red-500/20 text-red-400")
                            }>
                                {STORE_STATUS_OPTIONS.find((o) => o.value === status)?.label}
                            </span>
                        </div>
                    </div>

                    {/* Checklist */}
                    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-3">
                        <div className="text-xs text-white/40 font-semibold tracking-widest">CHECKLIST</div>
                        <div className="space-y-2">
                            <CheckRow ok={checks.hasName} label="Store name (min 2 chars)" />
                            <CheckRow ok={checks.hasCode} label="Store code / ID" />
                            <CheckRow ok={checks.hasAddress} label="Address line 1" />
                            <CheckRow ok={checks.hasCity} label="City selected" />
                            <CheckRow ok={checks.hasPhone} label="Phone number" />
                            <CheckRow ok={checks.vatOk} label="VAT number (if registered)" />
                        </div>
                    </div>

                    {/* Quick tips */}
                    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-3">
                        <div className="text-xs text-white/40 font-semibold tracking-widest">TIPS</div>
                        <div className="space-y-3 text-xs text-white/50 leading-relaxed">
                            <p>Use a consistent store code format like <span className="font-mono text-white/70">STR-001</span> for easy lookups.</p>
                            <p>The store type affects how it appears on reports and invoice headers.</p>
                            <p>Working days and hours are shown in the store selection screen for staff login.</p>
                        </div>
                    </div>

                    {/* Save button (sticky duplicate) */}
                    <button
                        onClick={onSave}
                        disabled={!canSave}
                        className={
                            "w-full h-11 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all " +
                            (canSave
                                ? "bg-white/90 text-black hover:bg-white/60"
                                : "bg-white/10 text-white/40 cursor-not-allowed")
                        }
                    >
                        {isSaving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                        {isSaving ? "Saving..." : (isEditing ? "Update Store" : "Save Store")}
                    </button>
                </div>
            </div>
        </div>
    );
}

