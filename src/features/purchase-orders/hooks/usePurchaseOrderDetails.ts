import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import api from "@/api/axios";

export type PurchaseOrderDetailLine = {
  id: string;
  productCode: string;
  productName: string;
  quantity: number;
  unitCost: number;
};

export type PurchaseOrderDetail = {
  id: string;
  poNumber: string;
  status: string;
  supplier: string;
  createdDate: string;
  expectedDate: string | null;
  paymentTerms: string | null;
  note: string | null;
  shippingFee: number;
  vatRate: number;
  subtotal: number;
  vatTotal: number;
  total: number;
  store?: {
    id: string;
    name: string;
    code: string;
  } | null;
  lines: PurchaseOrderDetailLine[];
};

type Banner = null | { type: "success" | "error"; text: string };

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

  return "Unable to complete the purchase-order request. Please try again.";
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function usePurchaseOrderDetails() {
  const { poNumber = "" } = useParams<{ poNumber: string }>();
  const [banner, setBanner] = useState<Banner>(null);
  const [order, setOrder] = useState<PurchaseOrderDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [status, setStatus] = useState("draft");
  const [supplier, setSupplier] = useState("");
  const [createdDate, setCreatedDate] = useState("");
  const [expectedDate, setExpectedDate] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [note, setNote] = useState("");
  const [shippingFee, setShippingFee] = useState(0);
  const [vatRate, setVatRate] = useState(0);
  const [lines, setLines] = useState<PurchaseOrderDetailLine[]>([]);

  function hydrateOrder(nextOrder: PurchaseOrderDetail) {
    setOrder(nextOrder);
    setStatus(nextOrder.status);
    setSupplier(nextOrder.supplier);
    setCreatedDate(nextOrder.createdDate);
    setExpectedDate(nextOrder.expectedDate || "");
    setPaymentTerms(nextOrder.paymentTerms || "");
    setNote(nextOrder.note || "");
    setShippingFee(nextOrder.shippingFee);
    setVatRate(nextOrder.vatRate);
    setLines(nextOrder.lines);
  }

  async function loadPurchaseOrder() {
    setIsLoading(true);
    setBanner(null);

    try {
      const response = await api.get<PurchaseOrderDetail>(`/purchase-orders/${poNumber}`);
      hydrateOrder(response.data);
    } catch (error) {
      setOrder(null);
      setLines([]);
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!poNumber.trim()) {
      setOrder(null);
      setLines([]);
      setBanner({ type: "error", text: "PO number is missing from the route." });
      setIsLoading(false);
      return;
    }

    void loadPurchaseOrder();
  }, [poNumber]);

  const totals = useMemo(() => {
    const subtotal = lines.reduce(
      (sum, line) =>
        sum +
        clampNumber(line.quantity, 0, 1_000_000) *
          clampNumber(line.unitCost, 0, 1_000_000_000),
      0,
    );
    const safeVatRate = clampNumber(vatRate, 0, 100);
    const safeShippingFee = clampNumber(shippingFee, 0, 1_000_000_000);
    const vatTotal = (subtotal * safeVatRate) / 100;
    const total = subtotal + vatTotal + safeShippingFee;

    return {
      subtotal,
      vatTotal,
      total,
    };
  }, [lines, shippingFee, vatRate]);

  function updateLine(id: string, patch: Partial<PurchaseOrderDetailLine>) {
    setLines((current) => current.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  async function savePurchaseOrder() {
    if (!poNumber.trim()) {
      setBanner({ type: "error", text: "PO number is missing from the route." });
      return false;
    }

    setIsSaving(true);
    setBanner(null);

    try {
      const response = await api.put<PurchaseOrderDetail>(`/purchase-orders/${poNumber}`, {
        status,
        supplier: supplier.trim(),
        createdDate,
        expectedDate: expectedDate || undefined,
        paymentTerms: paymentTerms.trim() || undefined,
        note: note.trim() || undefined,
        shippingFee: clampNumber(shippingFee, 0, 1_000_000_000),
        vatRate: clampNumber(vatRate, 0, 100),
        lines: lines.map((line) => ({
          productCode: line.productCode.trim(),
          productName: line.productName.trim(),
          quantity: clampNumber(line.quantity, 0, 1_000_000),
          unitCost: clampNumber(line.unitCost, 0, 1_000_000_000),
        })),
      });

      hydrateOrder(response.data);
      setBanner({ type: "success", text: "Purchase order updated successfully." });
      return true;
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return {
    banner,
    order,
    poNumber,
    isLoading,
    isSaving,
    status,
    setStatus,
    supplier,
    setSupplier,
    createdDate,
    setCreatedDate,
    expectedDate,
    setExpectedDate,
    paymentTerms,
    setPaymentTerms,
    note,
    setNote,
    shippingFee,
    setShippingFee,
    vatRate,
    setVatRate,
    lines,
    updateLine,
    totals,
    loadPurchaseOrder,
    savePurchaseOrder,
    setBanner,
  };
}
