import { useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

type Banner = null | { type: "success" | "error"; text: string };

type POStatus = "draft" | "pending" | "received";

type LineItem = {
  id: string;
  productCode: string;
  productName: string;
  quantity: number;
  unitCost: number;
};

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function generatePONumber() {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(1 + Math.random() * 999)).padStart(3, "0");
  return `PO-${year}-${seq}`;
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
      return `Purchase order request failed with status ${error.response.status}.`;
    }
  }

  return "Unable to save purchase order. Please try again.";
}

export function useCreatePurchaseOrderForm() {
  const { formatProductCode, findProductByCode } = useProductCodeLookup();

  const supplierOptions = useMemo(
    () => [
      "Al Rais Glass Trading",
      "Emirates Steel Co.",
      "Dubai Metal Works",
      "Sharjah Glass LLC",
      "Gulf Aluminium Supplies",
      "Modern Building Materials",
      "National Hardware Trading",
    ],
    []
  );

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [poNumber, setPoNumber] = useState(generatePONumber());
  const [status, setStatus] = useState<POStatus>("draft");
  const [supplier, setSupplier] = useState(supplierOptions[0] ?? "");
  const [createdDate, setCreatedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [expectedDate, setExpectedDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().slice(0, 10);
  });

  const [deliverToStore, setDeliverToStore] = useState("dubai_main");
  const [paymentTerms, setPaymentTerms] = useState("Net 14");
  const [note, setNote] = useState("");

  const [shippingFee, setShippingFee] = useState<number>(0);
  const [vatRate, setVatRate] = useState<number>(5);

  const [lines, setLines] = useState<LineItem[]>([
    {
      id: createId(),
      productCode: "",
      productName: "",
      quantity: 1,
      unitCost: 0,
    },
  ]);

  function addLine() {
    setLines((prev) => [
      ...prev,
      {
        id: createId(),
        productCode: "",
        productName: "",
        quantity: 1,
        unitCost: 0,
      },
    ]);
  }


  function removeLine(id: string) {
    setLines((prev) => (prev.length <= 1 ? prev : prev.filter((line) => line.id !== id)));
  }

  function updateLine(id: string, patch: Partial<LineItem>) {
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  async function typeProductCodeSuffix(id: string, rawSuffix: string) {
    const productCode = formatProductCode(rawSuffix);

    updateLine(id, { productCode, productName: "" });

    if (!productCode) {
      return;
    }

    const product = await findProductByCode(productCode);

    if (!product) {
      return;
    }

    updateLine(id, {
      productCode: product.productCode,
      productName: product.name,
      unitCost: product.costPrice,
    });
  }


  function regeneratePONumber() {
    setPoNumber(generatePONumber());
  }

  const computed = useMemo(() => {
    const resolved = lines.map((line) => {
      const qty = clampNumber(line.quantity, 0, 1_000_000);
      const unitCost = clampNumber(line.unitCost, 0, 1_000_000_000);
      const hasProductCode = line.productCode.trim().length > 0 && line.productName.trim().length > 0;
      const lineTotal = qty * unitCost;

      return {
        ...line,
        qty,
        unitCost,
        lineTotal,
        hasProductCode,
      };
    });

    const itemsCount = resolved.reduce((acc, line) => acc + line.qty, 0);
    const subtotal = resolved.reduce((acc, line) => acc + line.lineTotal, 0);
    const vat = (subtotal * clampNumber(vatRate, 0, 100)) / 100;
    const shipping = clampNumber(shippingFee, 0, 1_000_000_000);
    const total = subtotal + vat + shipping;

    const validLines = resolved.filter((line) => line.hasProductCode && line.qty > 0);

    return { resolved, itemsCount, subtotal, vat, shipping, total, validLineCount: validLines.length };
  }, [lines, vatRate, shippingFee]);


  const canSave = useMemo(() => {
    if (isSaving) return false;
    if (!poNumber.trim()) return false;
    if (!supplier.trim()) return false;
    if (computed.validLineCount <= 0) return false;
    return true;
  }, [isSaving, poNumber, supplier, computed.validLineCount]);

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({ type: "error", text: "Add supplier and at least one product line with quantity." });
      return;
    }

    const validLines = computed.resolved
      .filter((line) => line.hasProductCode && line.qty > 0)
      .map((line) => ({
        productCode: line.productCode,
        productName: line.productName,
        quantity: line.qty,
        unitCost: line.unitCost,
      }));

    if (validLines.length === 0) {
      setBanner({ type: "error", text: "At least one valid purchase-order line is required." });
      return;
    }

    setIsSaving(true);

    try {
      await api.post("/purchase-orders", {
        poNumber: poNumber.trim(),
        status,
        supplier: supplier.trim(),
        createdDate,
        expectedDate: expectedDate || undefined,
        paymentTerms: paymentTerms.trim() || undefined,
        note: note.trim() || undefined,
        shippingFee: clampNumber(shippingFee, 0, 1_000_000_000),
        vatRate: clampNumber(vatRate, 0, 100),
        lines: validLines,
      });

      setStatus("pending");
      setBanner({ type: "success", text: "Purchase order saved successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    supplierOptions,
    banner,
    isSaving,
    poNumber,
    setPoNumber,
    regeneratePONumber,
    status,
    setStatus,
    supplier,
    setSupplier,
    createdDate,
    setCreatedDate,
    expectedDate,
    setExpectedDate,
    deliverToStore,
    setDeliverToStore,
    paymentTerms,
    setPaymentTerms,
    note,
    setNote,
    shippingFee,
    setShippingFee,
    vatRate,
    setVatRate,
    computed,
    canSave,
    onSave,
    addLine,
    removeLine,
    updateLine,
    typeProductCodeSuffix,
    clampNumber,
  };
}
