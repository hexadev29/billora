import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import { type Product } from "../../types/product.type";

type Banner = null | { type: "success" | "error"; text: string };
export type Status = "active" | "inactive";

type SelectOption = {
  label: string;
  value: string;
};

type ProductsApiItem = {
  id: string;
  productCode: string;
  name: string;
  category: string;
  costPrice: number;
  openingStock: number;
  reorderLevel: number;
  unit: string;
  status: "ACTIVE" | "INACTIVE";
};

type ProductApiResponse = ProductsApiItem;

function toProduct(item: ProductsApiItem): Product {
  return {
    id: item.id,
    code: item.productCode,
    name: item.name,
    category: item.category,
    costPrice: item.costPrice,
    openingStock: item.openingStock,
    reorderLevel: item.reorderLevel,
    unit: item.unit,
    status: item.status,
  };
}

function numberOr(value: string, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function generateProductCode() {
  return String(Math.floor(1 + Math.random() * 999999)).padStart(6, "0");
}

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
      return `Create product failed with status ${error.response.status}.`;
    }

    return "Unable to connect to product service. Please try again.";
  }

  return "Unable to create product. Please try again.";
}

type UseAddProductFormOptions = {
  productId?: string;
  initialProduct?: Product;
};

function toStatus(value: Product["status"]): Status {
  return value === "INACTIVE" ? "inactive" : "active";
}

function toApiStatus(value: Status): Product["status"] {
  return value === "inactive" ? "INACTIVE" : "ACTIVE";
}

export function useAddProductForm({
  productId,
  initialProduct,
}: UseAddProductFormOptions = {}) {
  const isEditMode = Boolean(productId);

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [codeSuffix, setCodeSuffix] = useState(generateProductCode());
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<Status>("active");

  const [costPriceRaw, setCostPriceRaw] = useState("");
  const [openingStockRaw, setOpeningStockRaw] = useState("");
  const [reorderLevelRaw, setReorderLevelRaw] = useState("");
  const [unit, setUnit] = useState("pcs");

  const code = `C/${codeSuffix}`;

  const categoryOptions = useMemo(() => {
    if (!category.trim()) {
      return [];
    }

    return [category.trim()];
  }, [category]);

  const categorySelectOptions = useMemo<SelectOption[]>(
    () =>
      categoryOptions.map((categoryOption) => ({
        label: categoryOption,
        value: categoryOption,
      })),
    [categoryOptions]
  );

  const statusSelectOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
    []
  );

  const unitSelectOptions = useMemo<SelectOption[]>(
    () => [
      { label: "pcs", value: "pcs" },
      { label: "box", value: "box" },
      { label: "meter", value: "meter" },
      { label: "set", value: "set" },
    ],
    []
  );

  function handleCodeSuffixChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, "");
    setCodeSuffix(digitsOnly);
  }

  function handleDecimalInputChange(rawValue: string, setter: (value: string) => void) {
    const normalized = rawValue.replace(/[^\d.]/g, "");

    if (!normalized) {
      setter("");
      return;
    }

    if (normalized === "0") {
      setter("0");
      return;
    }

    if (normalized.startsWith("0") && !normalized.startsWith("0.")) {
      setter(normalized.replace(/^0+/, "") || "0");
      return;
    }

    setter(normalized);
  }

  function handleIntegerInputChange(rawValue: string, setter: (value: string) => void) {
    const digitsOnly = rawValue.replace(/\D/g, "");

    if (!digitsOnly) {
      setter("");
      return;
    }

    if (digitsOnly === "0") {
      setter("0");
      return;
    }

    setter(digitsOnly.replace(/^0+/, "") || "0");
  }

  function normalizeDecimalOnBlur(setter: (value: string) => void, value: string) {
    setter(value.trim() ? value : "0");
  }

  function normalizeIntegerOnBlur(setter: (value: string) => void, value: string) {
    setter(value.trim() ? value : "0");
  }

  function regenerateCode() {
    setCodeSuffix(generateProductCode());
  }

  const costPrice = numberOr(costPriceRaw, 0);
  const openingStock = Math.max(0, Math.floor(numberOr(openingStockRaw, 0)));
  const reorderLevel = Math.max(0, Math.floor(numberOr(reorderLevelRaw, 0)));
  const inventoryValue = openingStock * costPrice;

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    if (initialProduct) {
      setCodeSuffix(initialProduct.code.replace(/^C\//i, ""));
      setName(initialProduct.name);
      setCategory(initialProduct.category);
      setStatus(toStatus(initialProduct.status));
      setCostPriceRaw(String(initialProduct.costPrice));
      setOpeningStockRaw(String(initialProduct.openingStock));
      setReorderLevelRaw(String(initialProduct.reorderLevel));
      setUnit(initialProduct.unit || "pcs");
      return;
    }

    let mounted = true;
    setIsLoading(true);

    api.get<ProductApiResponse>(`/products/${productId}`)
      .then((response) => {
        if (!mounted) return;

        const existing = toProduct(response.data);

        setCodeSuffix(existing.code.replace(/^C\//i, ""));
        setName(existing.name);
        setCategory(existing.category);
        setStatus(toStatus(existing.status));
        setCostPriceRaw(String(existing.costPrice));
        setOpeningStockRaw(String(existing.openingStock));
        setReorderLevelRaw(String(existing.reorderLevel));
        setUnit(existing.unit || "pcs");
      })
      .catch((error) => {
        if (!mounted) return;
        setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      })
      .finally(() => {
        if (!mounted) return;
        setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [isEditMode, initialProduct, productId]);

  const canSave = useMemo(() => {
    if (isSaving || isLoading) return false;
    if (!name.trim()) return false;
    if (!category.trim()) return false;
    if (!isEditMode && !codeSuffix.trim()) return false;
    if (costPrice < 0) return false;
    return true;
  }, [isSaving, isLoading, name, category, codeSuffix, costPrice, isEditMode]);

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({
        type: "error",
        text: "Fill in product name, category, and code digits before saving.",
      });
      return;
    }

    setIsSaving(true);

    try {
      if (isEditMode && productId) {
        await api.put(`/products/${productId}`, {
          name: name.trim(),
          category: category.trim(),
          costPrice,
          reorderLevel,
          unit,
          status: toApiStatus(status),
        });

        setBanner({ type: "success", text: "Product updated successfully." });
      } else {
        await api.post("/products", {
          productCode: code,
          name: name.trim(),
          category: category.trim(),
          costPrice,
          openingStock,
          reorderLevel,
          unit,
          status: toApiStatus(status),
        });

        setBanner({ type: "success", text: "Product created successfully." });
      }
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    banner,
    isSaving,
    isLoading,
    isEditMode,
    codeSuffix,
    name,
    category,
    status,
    costPriceRaw,
    openingStockRaw,
    reorderLevelRaw,
    unit,
    code,
    costPrice,
    openingStock,
    reorderLevel,
    inventoryValue,
    canSave,
    categorySelectOptions,
    statusSelectOptions,
    unitSelectOptions,
    setName,
    setCategory,
    setStatus,
    setUnit,
    handleCostPriceChange: (value: string) => handleDecimalInputChange(value, setCostPriceRaw),
    handleOpeningStockChange: (value: string) => handleIntegerInputChange(value, setOpeningStockRaw),
    handleReorderLevelChange: (value: string) => handleIntegerInputChange(value, setReorderLevelRaw),
    handleCostPriceBlur: () => normalizeDecimalOnBlur(setCostPriceRaw, costPriceRaw),
    handleOpeningStockBlur: () => normalizeIntegerOnBlur(setOpeningStockRaw, openingStockRaw),
    handleReorderLevelBlur: () => normalizeIntegerOnBlur(setReorderLevelRaw, reorderLevelRaw),
    handleCodeSuffixChange,
    regenerateCode,
    onSave,
  };
}
