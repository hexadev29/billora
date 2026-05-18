import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import demoCountries from "../../data/mockCountries";

type StoreInfo = {
  id: string;
  name: string;
  type: string;
};

type StoreApiItem = {
  id: string;
  name: string;
  type: string;
};

type SettingsApiResponse = {
  companyName: string;
  phoneNumber: string;
  address: string;
  logoFileName?: string | null;
  currency: string;
  productCodePrefix: string;
  invoiceFormat: string;
  purchaseOrderFormat: string;
  vatNumber: string;
  autoBackupEnabled: boolean;
  backupFrequency: string;
  retentionPeriod: string;
  lastBackupAt?: string | null;
  lastBackupSizeMb?: number | null;
};

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const maybeMessage =
        (data as { message?: unknown; error?: unknown }).message ??
        (data as { message?: unknown; error?: unknown }).error;

      if (typeof maybeMessage === "string" && maybeMessage.trim()) {
        return maybeMessage;
      }
    }

    if (error.response?.status) {
      return `Request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to complete the settings request. Please try again.";
}

function getAssetUrl(path: string | null | undefined) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;

  const baseUrl = api.defaults.baseURL ?? window.location.origin;
  const origin = baseUrl.replace(/\/api\/v1\/?$/, "");
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function useSettings() {
  const [companyName, setCompanyName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [logoFileName, setLogoFileName] = useState<string | null>(null);

  const [currency, setCurrency] = useState("");
  const [productCodePrefix, setProductCodePrefix] = useState("C/");
  const [invoiceFormat, setInvoiceFormat] = useState("INV-{YYYY}-{###}");
  const [purchaseOrderFormat, setPurchaseOrderFormat] = useState("PO-{YYYY}-{###}");
  const [vatNumber, setVatNumber] = useState("");

  const [stores, setStores] = useState<StoreInfo[]>([]);
  const [storesLoading, setStoresLoading] = useState(true);
  const [storesError, setStoresError] = useState<string | null>(null);

  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true);
  const [backupFrequency, setBackupFrequency] = useState("daily");
  const [retentionPeriod, setRetentionPeriod] = useState("30_days");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRemovingLogo, setIsRemovingLogo] = useState(false);
  const [banner, setBanner] = useState<null | { type: "success" | "error"; text: string }>(null);
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null);
  const [lastBackupSizeMb, setLastBackupSizeMb] = useState<number | null>(null);

  const backupFrequencyOptions = useMemo(
    () => [
      { label: "Daily", value: "daily" },
      { label: "Weekly", value: "weekly" },
      { label: "Monthly", value: "monthly" },
    ],
    [],
  );

  const retentionOptions = useMemo(
    () => [
      { label: "7 days", value: "7_days" },
      { label: "14 days", value: "14_days" },
      { label: "30 days", value: "30_days" },
      { label: "90 days", value: "90_days" },
    ],
    [],
  );

  async function handleLogoSelect(file: File) {
    setBanner(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await api.post<SettingsApiResponse>("/settings/logo", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setLogoFileName(response.data.logoFileName ?? null);
      setBanner({ type: "success", text: "Logo uploaded successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    }
  }

  async function removeLogo() {
    setBanner(null);
    setIsRemovingLogo(true);

    try {
      const response = await api.delete<SettingsApiResponse>("/settings/logo");
      setLogoFileName(response.data.logoFileName ?? null);
      setBanner({ type: "success", text: "Logo removed successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsRemovingLogo(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function fetchSettings() {
      setIsLoading(true);
      setBanner(null);

      try {
        const response = await api.get<SettingsApiResponse>("/settings");

        if (!active) return;

        const data = response.data;
        setCompanyName(data.companyName ?? "");
        setPhoneNumber(data.phoneNumber ?? "");
        setAddress(data.address ?? "");
        setLogoFileName(data.logoFileName ?? null);
        setCurrency(data.currency ?? "");
        setProductCodePrefix(data.productCodePrefix ?? "C/");
        setInvoiceFormat(data.invoiceFormat ?? "INV-{YYYY}-{###}");
        setPurchaseOrderFormat(data.purchaseOrderFormat ?? "PO-{YYYY}-{###}");
        setVatNumber(data.vatNumber ?? "");
        setAutoBackupEnabled(Boolean(data.autoBackupEnabled));
        setBackupFrequency(data.backupFrequency ?? "daily");
        setRetentionPeriod(data.retentionPeriod ?? "30_days");
        setLastBackupAt(data.lastBackupAt ?? null);
        setLastBackupSizeMb(data.lastBackupSizeMb ?? null);
      } catch (error) {
        if (!active) return;
        setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    async function fetchStores() {
      setStoresLoading(true);
      setStoresError(null);

      try {
        const response = await api.get<StoreApiItem[]>("/stores");
        const items = Array.isArray(response.data) ? response.data : [];

        if (!active) return;

        setStores(
          items.map((item) => ({
            id: item.id,
            name: item.name,
            type: item.type,
          })),
        );
      } catch (error) {
        if (!active) return;
        setStores([]);
        setStoresError(getAxiosErrorMessage(error));
      } finally {
        if (active) {
          setStoresLoading(false);
        }
      }
    }

    void fetchSettings();
    void fetchStores();

    return () => {
      active = false;
    };
  }, []);

  async function saveAllChanges() {
    setBanner(null);
    setIsSaving(true);

    try {
      const response = await api.put<SettingsApiResponse>("/settings", {
        companyName,
        phoneNumber,
        address,
        logoFileName,
        currency,
        productCodePrefix,
        invoiceFormat,
        purchaseOrderFormat,
        vatNumber,
        autoBackupEnabled,
        backupFrequency,
        retentionPeriod,
      });

      setLastBackupAt(response.data.lastBackupAt ?? null);
      setLastBackupSizeMb(response.data.lastBackupSizeMb ?? null);
      setBanner({ type: "success", text: "Settings saved successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  async function backupNow() {
    setBanner(null);

    try {
      const response = await api.post<SettingsApiResponse>("/settings/backup-now");
      setLastBackupAt(response.data.lastBackupAt ?? null);
      setLastBackupSizeMb(response.data.lastBackupSizeMb ?? null);
      setBanner({ type: "success", text: "Backup completed successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    }
  }

  async function downloadBackup() {
    setBanner(null);

    try {
      const response = await api.get("/settings/backup");
      const blob = new Blob([JSON.stringify(response.data, null, 2)], {
        type: "application/json",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `billora-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setBanner({ type: "success", text: "Backup download started." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    }
  }

  const lastBackupLabel = useMemo(() => {
    if (!lastBackupAt) {
      return "Last backup: Not available yet";
    }

    const formattedDate = new Date(lastBackupAt).toLocaleString("en-AE", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const sizeLabel =
      typeof lastBackupSizeMb === "number"
        ? ` • ${lastBackupSizeMb.toFixed(2)} MB`
        : "";

    return `Last backup: ${formattedDate}${sizeLabel}`;
  }, [lastBackupAt, lastBackupSizeMb]);

  function addStore() {
    return;
  }

  function editStore() {
    return;
  }

  return {
    countries: demoCountries,
    companyName,
    setCompanyName,
    phoneNumber,
    setPhoneNumber,
    address,
    setAddress,
    logoFileName,
    logoUrl: getAssetUrl(logoFileName),
    handleLogoSelect,
    removeLogo,
    isRemovingLogo,
    currency,
    setCurrency,
    productCodePrefix,
    setProductCodePrefix,
    invoiceFormat,
    setInvoiceFormat,
    purchaseOrderFormat,
    setPurchaseOrderFormat,
    vatNumber,
    setVatNumber,
    stores,
    storesLoading,
    storesError,
    addStore,
    editStore,
    autoBackupEnabled,
    setAutoBackupEnabled,
    backupFrequency,
    setBackupFrequency,
    retentionPeriod,
    setRetentionPeriod,
    backupFrequencyOptions,
    retentionOptions,
    saveAllChanges,
    backupNow,
    downloadBackup,
    lastBackupLabel,
    isLoading,
    isSaving,
    banner,
  };
}
