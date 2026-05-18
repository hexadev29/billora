import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import { type Invoice } from "../../types/invoices.type";

type FilterOption = {
  label: string;
  value: string;
};

type StatusFilter = "all" | Invoice["status"];

type InvoicesApiItem = {
  invoiceNo: string;
  customerName: string;
  issueDate: string;
  total: number;
  status: string;
  store?: {
    name?: string | null;
  } | null;
};

type InvoicesApiPage = {
  content: InvoicesApiItem[];
};

function mapInvoiceStatus(status?: string): Invoice["status"] {
  const normalized = status?.trim().toLowerCase();
  if (normalized === "paid") return "paid";
  if (normalized === "overdue") return "overdue";
  return "pending";
}

function toInvoice(item: InvoicesApiItem): Invoice {
  return {
    id: item.invoiceNo,
    invoiceNo: item.invoiceNo,
    customer: item.customerName,
    total: item.total,
    date: item.issueDate,
    store: item.store?.name?.trim() || "Unknown Store",
    status: mapInvoiceStatus(item.status),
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

  return "Unable to load invoices. Please try again.";
}

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [storeFilter, setStoreFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [deletingInvoiceNo, setDeletingInvoiceNo] = useState<string | null>(null);
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function fetchInvoices() {
    setIsLoading(true);
    setLoadError(null);

    try {
      const response = await api.get<InvoicesApiPage>("/invoices", {
        params: {
          page: 0,
          size: 100,
          q: deferredSearch.trim() || undefined,
        },
      });

      const items = Array.isArray(response.data?.content) ? response.data.content : [];
      setInvoices(items.map(toInvoice));
    } catch (error) {
      setInvoices([]);
      setLoadError(getAxiosErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchInvoices();
  }, [deferredSearch]);

  const storeOptions = useMemo<FilterOption[]>(() => {
    const stores = Array.from(new Set(invoices.map((invoice) => invoice.store).filter(Boolean))).sort();
    return [
      { label: "All Stores", value: "all" },
      ...stores.map((store) => ({ label: store, value: store })),
    ];
  }, [invoices]);

  const statusOptions = useMemo<FilterOption[]>(() => {
    return [
      { label: "All Status", value: "all" },
      { label: "Paid", value: "paid" },
      { label: "Pending", value: "pending" },
      { label: "Overdue", value: "overdue" },
    ];
  }, []);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const matchesStore = storeFilter === "all" || invoice.store === storeFilter;
      const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
      const matchesFromDate = !dateFrom || invoice.date >= dateFrom;
      const matchesToDate = !dateTo || invoice.date <= dateTo;

      return matchesStore && matchesStatus && matchesFromDate && matchesToDate;
    });
  }, [invoices, storeFilter, statusFilter, dateFrom, dateTo]);

  function onDeleteInvoice(invoice: Invoice) {
    setDeleteError(null);
    setInvoiceToDelete(invoice);
  }

  function closeDeleteModal() {
    if (deletingInvoiceNo) {
      return;
    }

    setInvoiceToDelete(null);
    setDeleteError(null);
  }

  async function confirmDeleteInvoice() {
    if (!invoiceToDelete) {
      return;
    }

    setDeletingInvoiceNo(invoiceToDelete.invoiceNo);
    setDeleteError(null);

    try {
      await api.delete(`/invoices/${invoiceToDelete.invoiceNo}`);
      setInvoices((current) =>
        current.filter((item) => item.invoiceNo !== invoiceToDelete.invoiceNo),
      );
      setInvoiceToDelete(null);
    } catch (error) {
      setDeleteError(getAxiosErrorMessage(error));
    } finally {
      setDeletingInvoiceNo(null);
    }
  }

  return {
    invoices,
    filteredInvoices,
    storeOptions,
    statusOptions,
    search,
    setSearch,
    storeFilter,
    setStoreFilter,
    statusFilter,
    setStatusFilter,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    isLoading,
    loadError,
    deletingInvoiceNo,
    invoiceToDelete,
    deleteError,
    onDeleteInvoice,
    closeDeleteModal,
    confirmDeleteInvoice,
    refetchInvoices: fetchInvoices,
  };
}
