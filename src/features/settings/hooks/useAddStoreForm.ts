import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import api from "@/api/axios";

export type StoreType = "main" | "branch" | "warehouse" | "outlet" | "kiosk";
export type StoreStatus = "active" | "inactive" | "coming_soon";

export type Banner = null | { type: "success" | "error"; text: string };

export const STORE_TYPE_OPTIONS: { label: string; value: StoreType }[] = [
    { label: "Main Location", value: "main" },
    { label: "Branch", value: "branch" },
    { label: "Warehouse", value: "warehouse" },
    { label: "Outlet", value: "outlet" },
    { label: "Kiosk", value: "kiosk" },
];

export const STORE_STATUS_OPTIONS: { label: string; value: StoreStatus }[] = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Coming Soon", value: "coming_soon" },
];

export const UAE_CITIES = [
    "Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Ras Al Khaimah",
    "Umm Al Quwain", "Fujairah", "Al Ain", "Khor Fakkan",
];

const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

type ApiStoreResponse = {
    id: string;
    name: string;
    code: string;
    type: string;
    status: string;
    currency: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    country: string;
    poBox?: string;
    mapsLink?: string;
    storePhone: string;
    storeEmail?: string;
    managerName?: string;
    managerPhone?: string;
    openingTime: string;
    closingTime: string;
    workingDays: string;
    vatRegistered: boolean;
    vatNumber?: string;
    notes?: string;
};

function normalizeStatus(statusRaw?: string): StoreStatus {
    const normalized = (statusRaw ?? "").trim().toLowerCase();
    if (normalized === "active") return "active";
    if (normalized === "inactive") return "inactive";
    return "coming_soon";
}

function normalizeType(typeRaw?: string): StoreType {
    const normalized = (typeRaw ?? "").trim().toLowerCase();
    if (normalized === "main") return "main";
    if (normalized === "branch") return "branch";
    if (normalized === "warehouse") return "warehouse";
    if (normalized === "outlet") return "outlet";
    return "kiosk";
}

export function useAddStoreForm(storeId?: string) {
    const navigate = useNavigate();
    const isEditing = Boolean(storeId);

    // Identity
    const [storeName, setStoreName] = useState("");
    const [storeCode, setStoreCode] = useState("");
    const [storeType, setStoreType] = useState<StoreType>("branch");
    const [status, setStatus] = useState<StoreStatus>("active");

    // Location
    const [addressLine1, setAddressLine1] = useState("");
    const [addressLine2, setAddressLine2] = useState("");
    const [city, setCity] = useState("Dubai");
    const [country, setCountry] = useState("UAE");
    const [poBox, setPoBox] = useState("");
    const [googleMapsLink, setGoogleMapsLink] = useState("");

    // Contact
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [managerName, setManagerName] = useState("");
    const [managerPhone, setManagerPhone] = useState("");

    // Operations
    const [openTime, setOpenTime] = useState("09:00");
    const [closeTime, setCloseTime] = useState("21:00");
    const [workingDays, setWorkingDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
    const [currency, setCurrency] = useState("AED");
    const [vatRegistered, setVatRegistered] = useState(false);
    const [vatNumber, setVatNumber] = useState("");
    const [notes, setNotes] = useState("");

    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingStore, setIsLoadingStore] = useState(isEditing);
    const [banner, setBanner] = useState<Banner>(null);

    const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    useEffect(() => {
        if (!storeId) {
            setIsLoadingStore(false);
            return;
        }

        let active = true;

        async function fetchStore() {
            setBanner(null);
            setIsLoadingStore(true);

            const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
            if (!accessToken) {
                if (!active) return;
                setBanner({ type: "error", text: "Authentication token missing. Please login again." });
                setIsLoadingStore(false);
                return;
            }

            try {
                const response = await api.get<ApiStoreResponse>(`/stores/${storeId}`, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                });

                if (!active) return;
                const row = response.data;

                setStoreName(row.name ?? "");
                setStoreCode(row.code ?? "");
                setStoreType(normalizeType(row.type));
                setStatus(normalizeStatus(row.status));
                setAddressLine1(row.addressLine1 ?? "");
                setAddressLine2(row.addressLine2 ?? "");
                setCity(row.city ?? "Dubai");
                setCountry(row.country ?? "UAE");
                setPoBox(row.poBox ?? "");
                setGoogleMapsLink(row.mapsLink ?? "");
                setPhone(row.storePhone ?? "");
                setEmail(row.storeEmail ?? "");
                setManagerName(row.managerName ?? "");
                setManagerPhone(row.managerPhone ?? "");
                setOpenTime(row.openingTime ?? "09:00");
                setCloseTime(row.closingTime ?? "21:00");
                setWorkingDays((row.workingDays ?? "").split(",").map((d) => d.trim()).filter(Boolean));
                setCurrency(row.currency ?? "AED");
                setVatRegistered(Boolean(row.vatRegistered));
                setVatNumber(row.vatNumber ?? "");
                setNotes(row.notes ?? "");
            } catch (error) {
                if (!active) return;
                let message = "Failed to load store details.";

                if (error instanceof AxiosError) {
                    const maybeMessage = (error.response?.data as { message?: unknown } | undefined)?.message;
                    if (typeof maybeMessage === "string" && maybeMessage.trim()) {
                        message = maybeMessage;
                    }
                }

                setBanner({ type: "error", text: message });
            } finally {
                if (active) setIsLoadingStore(false);
            }
        }

        fetchStore();

        return () => {
            active = false;
        };
    }, [storeId]);

    function toggleDay(day: string) {
        setWorkingDays((prev) =>
            prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
        );
    }

    const checks = {
        hasName: storeName.trim().length >= 2,
        hasCode: storeCode.trim().length >= 2,
        hasAddress: addressLine1.trim().length >= 5,
        hasCity: city.trim().length > 0,
        hasPhone: phone.trim().length >= 7,
        vatOk: !vatRegistered || vatNumber.trim().length >= 5,
    };

    const canSave = useMemo(
        () => Object.values(checks).every(Boolean) && !isSaving && !isLoadingStore,
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [storeName, storeCode, addressLine1, city, phone, vatRegistered, vatNumber, isSaving, isLoadingStore]
    );

    async function onSave() {
        if (!canSave) return;
        setBanner(null);
        setIsSaving(true);

        const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
        if (!accessToken) {
            setIsSaving(false);
            setBanner({ type: "error", text: "Authentication token missing. Please login again." });
            return;
        }

        try {
            const payload = {
                name: storeName.trim(),
                code: storeCode.trim(),
                type: storeType,
                status,
                addressLine1: addressLine1.trim(),
                addressLine2: addressLine2.trim(),
                city: city.trim(),
                country: country.trim(),
                poBox: poBox.trim(),
                mapsLink: googleMapsLink.trim(),
                storePhone: phone.trim(),
                storeEmail: email.trim(),
                managerName: managerName.trim(),
                managerPhone: managerPhone.trim(),
                openingTime: openTime,
                closingTime: closeTime,
                workingDays: workingDays.join(","),
                currency: currency.trim(),
                vatRegistered,
                vatNumber: vatNumber.trim(),
                notes: notes.trim(),
            };

            if (isEditing && storeId) {
                await api.patch(
                    `/stores/${storeId}`,
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );
            } else {
                await api.post(
                    "/stores",
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );
            }

            setBanner({ type: "success", text: isEditing ? "Store updated successfully." : "Store created successfully." });
        setTimeout(() => navigate("/app/settings"), 1000);
        } catch (error) {
            let message = isEditing ? "Failed to update store. Please try again." : "Failed to create store. Please try again.";

            if (error instanceof AxiosError) {
                const maybeMessage = (error.response?.data as { message?: unknown } | undefined)?.message;
                if (typeof maybeMessage === "string" && maybeMessage.trim()) {
                    message = maybeMessage;
                } else if (error.response?.status === 401) {
                    message = "Session expired. Please login again.";
                }
            }

            setBanner({ type: "error", text: message });
        } finally {
            setIsSaving(false);
        }
    }

    return {
        // identity
        storeName, setStoreName,
        storeCode, setStoreCode,
        storeType, setStoreType,
        status, setStatus,
        // location
        addressLine1, setAddressLine1,
        addressLine2, setAddressLine2,
        city, setCity,
        country, setCountry,
        poBox, setPoBox,
        googleMapsLink, setGoogleMapsLink,
        // contact
        phone, setPhone,
        email, setEmail,
        managerName, setManagerName,
        managerPhone, setManagerPhone,
        // operations
        openTime, setOpenTime,
        closeTime, setCloseTime,
        workingDays, toggleDay,
        currency, setCurrency,
        vatRegistered, setVatRegistered,
        vatNumber, setVatNumber,
        notes, setNotes,
        // meta
        DAYS,
        checks,
        canSave,
        isSaving,
        isEditing,
        isLoadingStore,
        banner,
        onSave,
    };
}

