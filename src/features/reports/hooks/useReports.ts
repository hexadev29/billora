import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";

export type ReportSalesOverviewPoint = {
  name: string;
  sales: number;
};

export type ReportProfitTrendPoint = {
  month: string;
  profit: number;
};

export type ReportStorePerformancePoint = {
  name: string;
  value: number;
};

export type ReportTopSellingProduct = {
  name: string;
  value: number;
};

type ReportsSummaryResponse = {
  salesOverviewData: ReportSalesOverviewPoint[];
  salesOverviewYTicks: number[];
  profitTrendsData: ReportProfitTrendPoint[];
  storePerformanceData: ReportStorePerformancePoint[];
  topSellingProducts: ReportTopSellingProduct[];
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
      return `Reports request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to load reports summary. Please try again.";
}

export function useReports() {
  const [summary, setSummary] = useState<ReportsSummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api.get<ReportsSummaryResponse>("/reports/summary");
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
    salesOverviewData: summary?.salesOverviewData ?? [],
    salesOverviewYTicks: summary?.salesOverviewYTicks ?? [0, 150000, 300000, 450000, 600000],
    profitTrendsData: summary?.profitTrendsData ?? [],
    storePerformanceData: summary?.storePerformanceData ?? [],
    topSellingProducts: summary?.topSellingProducts ?? [],
    isLoading,
    error,
  };
}
