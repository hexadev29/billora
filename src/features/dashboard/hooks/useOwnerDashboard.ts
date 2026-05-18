import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";

type DashboardSalesProfitPoint = {
  name: string;
  sales: number;
  profit: number;
};

type DashboardResponse = {
  kpis: Array<{
    title: string;
    value: string;
    change?: string;
    positive?: boolean;
  }>;
  lowStockItems: Array<{
    name: string;
    sku: string;
    units: number;
    min: number;
  }>;
  stores: Array<{
    name: string;
    sales: string;
    orders: number;
    growth: number;
  }>;
  recentInvoices: Array<{
    name: string;
    id: string;
    date: string;
    amount: string;
    status: "paid" | "pending" | "overdue";
  }>;
  chartData: DashboardSalesProfitPoint[];
  chartYAxisTicks: number[];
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
      return `Dashboard request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to load dashboard summary. Please try again.";
}

export function useOwnerDashboard() {
  const [summary, setSummary] = useState<DashboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api.get<DashboardResponse>("/dashboard/summary");
        if (!active) return;
        setSummary(response.data);
      } catch (loadError) {
        if (!active) return;
        setSummary(null);
        setError(getAxiosErrorMessage(loadError));
      } finally {
        if (!active) return;
        setIsLoading(false);
      }
    }

    void loadSummary();

    return () => {
      active = false;
    };
  }, []);

  return {
    kpis: summary?.kpis ?? [],
    lowStockItems: summary?.lowStockItems ?? [],
    stores: summary?.stores ?? [],
    recentInvoices: summary?.recentInvoices ?? [],
    chartData: summary?.chartData ?? [],
    chartYAxisTicks: summary?.chartYAxisTicks ?? [0, 8000, 15000, 23000, 30000],
    isLoading,
    error,
  };
}
