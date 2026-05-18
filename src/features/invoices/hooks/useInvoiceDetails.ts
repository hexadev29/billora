import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import api from "@/api/axios";
import type { InvoiceStatus } from "../../create-invoice/types/createInvoice.types";

export type InvoiceLine = {
  id: string;
  sku: string | null;
  description: string;
  quantity: number;
  unitPrice: number;
  discountRate: number;
  taxRate: number;
};

export type InvoiceDetailsResponse = {
  invoiceNo: string;
  status: string;
  currency: string;
  issueDate: string;
  dueDate: string | null;
  paymentTerms: string | null;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string | null;
  customerTRN: string | null;
  billingAddress: string | null;
  notes: string | null;
  internalNotes: string | null;
  shippingFee: number;
  invoiceDiscountRate: number;
  subtotal: number;
  lineDiscountTotal: number;
  invoiceDiscount: number;
  taxTotal: number;
  total: number;
  store?: {
    id: string;
    name: string;
    code: string;
  } | null;
  lines: InvoiceLine[];
};

export type InvoiceDetailsBanner = null | { type: "success" | "error"; text: string };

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
      return `Invoice request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to complete the invoice request. Please try again.";
}

function mapStatus(status?: string): InvoiceStatus {
  const normalized = status?.trim().toLowerCase();
  if (normalized === "paid") return "paid";
  if (normalized === "cancelled") return "cancelled";
  if (normalized === "pending") return "pending";
  return "draft";
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function createLineTotals(line: InvoiceLine) {
  const subtotal = line.quantity * line.unitPrice;
  const discount = (subtotal * line.discountRate) / 100;
  const taxable = Math.max(0, subtotal - discount);
  const tax = (taxable * line.taxRate) / 100;
  const total = taxable + tax;

  return { subtotal, discount, taxable, tax, total };
}

export function useInvoiceDetails() {
  const { invoiceNo = "" } = useParams<{ invoiceNo: string }>();
  const [banner, setBanner] = useState<InvoiceDetailsBanner>(null);
  const [invoice, setInvoice] = useState<InvoiceDetailsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [status, setStatus] = useState<InvoiceStatus>("draft");
  const [currency, setCurrency] = useState("AED");
  const [issueDate, setIssueDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerTRN, setCustomerTRN] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [internalNotes, setInternalNotes] = useState("");
  const [shippingFee, setShippingFee] = useState(0);
  const [invoiceDiscountRate, setInvoiceDiscountRate] = useState(0);
  const [lines, setLines] = useState<InvoiceLine[]>([]);

  function hydrateForm(nextInvoice: InvoiceDetailsResponse) {
    setInvoice(nextInvoice);
    setStatus(mapStatus(nextInvoice.status));
    setCurrency(nextInvoice.currency);
    setIssueDate(nextInvoice.issueDate);
    setDueDate(nextInvoice.dueDate || "");
    setPaymentTerms(nextInvoice.paymentTerms || "");
    setCustomerName(nextInvoice.customerName);
    setCustomerEmail(nextInvoice.customerEmail || "");
    setCustomerPhone(nextInvoice.customerPhone || "");
    setCustomerTRN(nextInvoice.customerTRN || "");
    setBillingAddress(nextInvoice.billingAddress || "");
    setNotes(nextInvoice.notes || "");
    setInternalNotes(nextInvoice.internalNotes || "");
    setShippingFee(nextInvoice.shippingFee);
    setInvoiceDiscountRate(nextInvoice.invoiceDiscountRate);
    setLines(nextInvoice.lines);
  }

  async function loadInvoice() {
    setIsLoading(true);
    setBanner(null);

    try {
      const response = await api.get<InvoiceDetailsResponse>(`/invoices/${invoiceNo}`);
      hydrateForm(response.data);
    } catch (error) {
      setInvoice(null);
      setLines([]);
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!invoiceNo.trim()) {
      setInvoice(null);
      setLines([]);
      setBanner({ type: "error", text: "Invoice number is missing from the route." });
      setIsLoading(false);
      return;
    }

    void loadInvoice();
  }, [invoiceNo]);

  const lineSummaries = useMemo(
    () =>
      lines.map((line) => ({
        ...line,
        computed: createLineTotals(line),
      })),
    [lines],
  );

  const totals = useMemo(() => {
    const subtotal = lineSummaries.reduce((sum, line) => sum + line.computed.subtotal, 0);
    const lineDiscountTotal = lineSummaries.reduce((sum, line) => sum + line.computed.discount, 0);
    const taxTotal = lineSummaries.reduce((sum, line) => sum + line.computed.tax, 0);
    const invoiceDiscount =
      (Math.max(0, subtotal - lineDiscountTotal) *
        clampNumber(invoiceDiscountRate, 0, 100)) /
      100;
    const shipping = clampNumber(shippingFee, 0, 1_000_000_000);
    const total = Math.max(0, subtotal - lineDiscountTotal - invoiceDiscount) + taxTotal + shipping;

    return {
      subtotal,
      lineDiscountTotal,
      taxTotal,
      invoiceDiscount,
      shipping,
      total,
    };
  }, [invoiceDiscountRate, lineSummaries, shippingFee]);

  function updateLine(id: string, patch: Partial<InvoiceLine>) {
    setLines((current) => current.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  async function saveInvoice() {
    if (!invoiceNo.trim()) {
      setBanner({ type: "error", text: "Invoice number is missing from the route." });
      return false;
    }

    setIsSaving(true);
    setBanner(null);

    try {
      const response = await api.put<InvoiceDetailsResponse>(`/invoices/${invoiceNo}`, {
        status,
        currency,
        issueDate,
        dueDate: dueDate || undefined,
        paymentTerms: paymentTerms.trim() || undefined,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || undefined,
        customerPhone: customerPhone.trim() || undefined,
        customerTRN: customerTRN.trim() || undefined,
        billingAddress: billingAddress.trim() || undefined,
        notes: notes.trim() || undefined,
        internalNotes: internalNotes.trim() || undefined,
        shippingFee: clampNumber(shippingFee, 0, 1_000_000_000),
        invoiceDiscountRate: clampNumber(invoiceDiscountRate, 0, 100),
        lines: lines.map((line) => ({
          sku: line.sku || undefined,
          description: line.description.trim(),
          quantity: clampNumber(line.quantity, 0, 1_000_000),
          unitPrice: clampNumber(line.unitPrice, 0, 1_000_000_000),
          discountRate: clampNumber(line.discountRate, 0, 100),
          taxRate: clampNumber(line.taxRate, 0, 100),
        })),
      });

      hydrateForm(response.data);
      setBanner({ type: "success", text: "Invoice updated successfully." });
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
    invoice,
    invoiceNo,
    isLoading,
    isSaving,
    status,
    setStatus,
    currency,
    setCurrency,
    issueDate,
    setIssueDate,
    dueDate,
    setDueDate,
    paymentTerms,
    setPaymentTerms,
    customerName,
    setCustomerName,
    customerEmail,
    setCustomerEmail,
    customerPhone,
    setCustomerPhone,
    customerTRN,
    setCustomerTRN,
    billingAddress,
    setBillingAddress,
    notes,
    setNotes,
    internalNotes,
    setInternalNotes,
    shippingFee,
    setShippingFee,
    invoiceDiscountRate,
    setInvoiceDiscountRate,
    lines,
    lineSummaries,
    totals,
    updateLine,
    setBanner,
    loadInvoice,
    saveInvoice,
  };
}
