import { useMemo, useState } from "react";
import type { BannerState, InvoiceStatus, InvoiceTotals, LineItem } from "../types/createInvoice.types";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";
import api from "@/api/axios";
import { AxiosError } from "axios";

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function defaultLineItem(): LineItem {
  return {
    id: createId(),
    description: "",
    sku: "",
    quantity: 1,
    unitPrice: 0,
    discountRate: 0,
    taxRate: 5,
  };
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function generateInvoiceNo() {
  const year = new Date().getFullYear();
  const seq = Math.floor(Math.random() * 900) + 100;
  return `INV-${year}-${seq}`;
}

export function formatMoneyAED(value: number) {
  const safe = Number.isFinite(value) ? value : 0;
  return `AED ${safe.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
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
      return `Invoice save failed with status ${error.response.status}.`;
    }
  }

  return "Unable to save invoice. Please try again.";
}

export function useCreateInvoiceForm() {
  const { formatProductCode, findProductByCode } = useProductCodeLookup();

  const [banner, setBanner] = useState<BannerState>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [invoiceNo, setInvoiceNo] = useState(generateInvoiceNo());
  const [status, setStatus] = useState<InvoiceStatus>("draft");
  const [store, setStore] = useState("dubai_main");
  const [currency, setCurrency] = useState("AED");
  const [issueDate, setIssueDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [paymentTerms, setPaymentTerms] = useState("Net 14");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerTRN, setCustomerTRN] = useState("");
  const [billingAddress, setBillingAddress] = useState("");

  const [notes, setNotes] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  const [shippingFee, setShippingFee] = useState<number>(0);
  const [invoiceDiscountRate, setInvoiceDiscountRate] = useState<number>(0);

  const [items, setItems] = useState<LineItem[]>([
    defaultLineItem(),
  ]);

  const totals: InvoiceTotals = useMemo(() => {
    const computedLines = items.map((line) => {
      const qty = clampNumber(line.quantity, 0, 1_000_000);
      const price = clampNumber(line.unitPrice, 0, 1_000_000_000);
      const lineSubtotal = qty * price;
      const lineDiscount = (lineSubtotal * clampNumber(line.discountRate, 0, 100)) / 100;
      const taxable = Math.max(0, lineSubtotal - lineDiscount);
      const lineTax = (taxable * clampNumber(line.taxRate, 0, 100)) / 100;
      const lineTotal = taxable + lineTax;
      return {
        lineSubtotal,
        lineDiscount,
        taxable,
        lineTax,
        lineTotal,
      };
    });

    const subtotal = computedLines.reduce((acc, c) => acc + c.lineSubtotal, 0);
    const lineDiscountTotal = computedLines.reduce((acc, c) => acc + c.lineDiscount, 0);
    const taxTotal = computedLines.reduce((acc, c) => acc + c.lineTax, 0);
    const invoiceDiscount =
      (Math.max(0, subtotal - lineDiscountTotal) * clampNumber(invoiceDiscountRate, 0, 100)) / 100;
    const shipping = clampNumber(shippingFee, 0, 1_000_000_000);

    const total = Math.max(0, subtotal - lineDiscountTotal - invoiceDiscount) + taxTotal + shipping;

    return {
      subtotal,
      lineDiscountTotal,
      invoiceDiscount,
      taxTotal,
      shipping,
      total,
    };
  }, [items, invoiceDiscountRate, shippingFee]);

  const canSubmit = useMemo(() => {
    if (isSaving) return false;

    const hasCustomer = customerName.trim().length > 1;
    const hasAtLeastOneLine = items.some(
      (l) => l.description.trim().length > 0 && l.quantity > 0 && l.unitPrice >= 0
    );

    return hasCustomer && hasAtLeastOneLine;
  }, [customerName, items, isSaving]);

  function updateLine(id: string, patch: Partial<LineItem>) {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function addLine() {
    setItems((prev) => [
      ...prev,
      defaultLineItem(),
    ]);
  }

async function typeProductCodeSuffix(id: string, rawSuffix: string) {
  const fullCode = formatProductCode(rawSuffix);

  updateLine(id, {
    sku: fullCode,
  });

  if (!fullCode) {
    return;
  }

  const product = await findProductByCode(fullCode);

  if (!product) {
    return;
  }

  updateLine(id, {
    sku: product.productCode,
    description: product.name,
  });
}


  function removeLine(id: string) {
    setItems((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((l) => l.id !== id);
    });
  }

  function regenerateInvoiceNo() {
    setInvoiceNo(generateInvoiceNo());
  }

  async function submit() {
    setBanner(null);

    if (!canSubmit) {
      setBanner({
        type: "error",
        text: "Add a customer name and at least one valid line item to create an invoice.",
      });
      return;
    }

    const validLines = items
      .map((line) => ({
        sku: line.sku?.trim() || undefined,
        description: line.description.trim(),
        quantity: clampNumber(line.quantity, 0, 1_000_000),
        unitPrice: clampNumber(line.unitPrice, 0, 1_000_000_000),
        discountRate: clampNumber(line.discountRate, 0, 100),
        taxRate: clampNumber(line.taxRate, 0, 100),
      }))
      .filter((line) => line.description && line.quantity > 0);

    if (validLines.length === 0) {
      setBanner({
        type: "error",
        text: "At least one valid invoice line is required.",
      });
      return;
    }

    setIsSaving(true);

    try {
      await api.post("/invoices", {
        invoiceNo,
        status,
        currency,
        issueDate,
        dueDate,
        paymentTerms,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || undefined,
        customerPhone: customerPhone.trim() || undefined,
        customerTRN: customerTRN.trim() || undefined,
        billingAddress: billingAddress.trim() || undefined,
        notes: notes.trim() || undefined,
        internalNotes: internalNotes.trim() || undefined,
        shippingFee,
        invoiceDiscountRate,
        lines: validLines,
      });

      setStatus("pending");
      setBanner({ type: "success", text: "Invoice saved successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    banner,
    setBanner,

    invoiceNo,
    setInvoiceNo,
    regenerateInvoiceNo,

    status,
    setStatus,
    store,
    setStore,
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

    items,
    updateLine,
    addLine,
    removeLine,
    typeProductCodeSuffix,

    totals,
    canSubmit,
    submit,
    isSaving,
  };
}

export function numberInput(value: string, min: number, max: number) {
  return clampNumber(Number(value), min, max);
}
