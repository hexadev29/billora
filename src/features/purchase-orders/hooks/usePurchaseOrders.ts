import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import { type PurchaseOrder } from "../../types/po.type";

type StatusFilter = "All" | "Pending" | "Received";

type PurchaseOrdersApiItem = {
  id: string;
  poNumber: string;
  supplier: string;
  expectedDate: string | null;
  total: number;
  status: string;
  lines: Array<{
    productName: string;
    quantity: number;
  }>;
};

type PurchaseOrdersApiPage = {
  content: PurchaseOrdersApiItem[];
};

function mapStatus(status?: string): PurchaseOrder["status"] {
  const normalized = status?.trim().toLowerCase();
  return normalized === "received" ? "received" : "pending";
}

function toStatusFilter(status: PurchaseOrder["status"]): StatusFilter {
  return status === "pending" ? "Pending" : "Received";
}

function toPurchaseOrder(item: PurchaseOrdersApiItem): PurchaseOrder {
  return {
    id: item.id,
    poNumber: item.poNumber,
    supplier: item.supplier,
    products: item.lines.map((line) => line.productName),
    items: item.lines.reduce((sum, line) => sum + line.quantity, 0),
    total: item.total,
    expected: item.expectedDate || "-",
    status: mapStatus(item.status),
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
      return `Purchase-order request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to load purchase orders. Please try again.";
}

export function usePurchaseOrders() {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [deletingPONumber, setDeletingPONumber] = useState<string | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<PurchaseOrder | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function fetchPurchaseOrders() {
    setIsLoading(true);
    setLoadError(null);

    try {
      const response = await api.get<PurchaseOrdersApiPage>("/purchase-orders", {
        params: {
          page: 0,
          size: 100,
          q: deferredSearch.trim() || undefined,
        },
      });

      const items = Array.isArray(response.data?.content) ? response.data.content : [];
      setOrders(items.map(toPurchaseOrder));
    } catch (error) {
      setOrders([]);
      setLoadError(getAxiosErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchPurchaseOrders();
  }, [deferredSearch]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "All" || toStatusFilter(order.status) === statusFilter;

      return matchesStatus;
    });
  }, [orders, statusFilter]);

  function onDeleteOrder(order: PurchaseOrder) {
    setDeleteError(null);
    setOrderToDelete(order);
  }

  function closeDeleteModal() {
    if (deletingPONumber) {
      return;
    }

    setOrderToDelete(null);
    setDeleteError(null);
  }

  async function confirmDeleteOrder() {
    if (!orderToDelete) {
      return;
    }

    setDeletingPONumber(orderToDelete.poNumber);
    setDeleteError(null);

    try {
      await api.delete(`/purchase-orders/${orderToDelete.poNumber}`);
      setOrders((current) =>
        current.filter((item) => item.poNumber !== orderToDelete.poNumber),
      );
      setOrderToDelete(null);
    } catch (error) {
      setDeleteError(getAxiosErrorMessage(error));
    } finally {
      setDeletingPONumber(null);
    }
  }

  return {
    orders,
    filteredOrders,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    isLoading,
    loadError,
    deletingPONumber,
    orderToDelete,
    deleteError,
    onDeleteOrder,
    closeDeleteModal,
    confirmDeleteOrder,
    refetchPurchaseOrders: fetchPurchaseOrders,
  };
}
