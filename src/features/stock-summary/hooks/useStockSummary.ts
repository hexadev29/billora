import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import type { StockItem } from "../../types/stock.type";

type ProductsApiItem = {
  id: string;
  productCode: string;
  name: string;
  category: string;
  costPrice: number;
  openingStock: number;
  reorderLevel: number;
};

type ProductsApiPage = {
  content: ProductsApiItem[];
};

function toStockItem(item: ProductsApiItem): StockItem {
  return {
    id: item.id,
    productCode: item.productCode,
    productName: item.name,
    category: item.category,
    available: item.openingStock,
    reserved: 0,
    price: item.costPrice,
    threshold: item.reorderLevel,
  };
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
      return `Request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to load stock summary. Please try again.";
}

export function useStockSummary() {
  const [items, setItems] = useState<StockItem[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  async function fetchStockSummary() {
    setIsLoading(true);
    setLoadError(null);

    try {
      const response = await api.get<ProductsApiPage>("/products", {
        params: {
          page: 0,
          size: 100,
          q: search.trim() || undefined,
        },
      });

      const content = Array.isArray(response.data?.content) ? response.data.content : [];
      setItems(content.map(toStockItem));
    } catch (error) {
      setItems([]);
      setLoadError(getAxiosErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchStockSummary();
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return items;
    }

    return items.filter((item) => {
      return (
        item.productCode.toLowerCase().includes(normalizedSearch) ||
        item.productName.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [items, search]);

  const totalStockValue = useMemo(
    () => items.reduce((sum, item) => sum + item.available * item.price, 0),
    [items],
  );

  const lowStockItems = useMemo(
    () => items.filter((item) => item.available <= item.threshold).length,
    [items],
  );

  return {
    items,
    filteredItems,
    search,
    setSearch,
    isLoading,
    loadError,
    totalStockValue,
    lowStockItems,
    refetchStockSummary: fetchStockSummary,
  };
}
