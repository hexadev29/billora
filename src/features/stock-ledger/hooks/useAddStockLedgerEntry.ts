import { AxiosError } from "axios";
import { useEffect, useMemo, useState } from "react";
import type { MovementType } from "../../types/ledger.type";
import { createStockLedgerEntry } from "../api/stockLedgerApi";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

type Banner = null | { type: "success" | "error"; text: string };

type StoreKey = "dubai_main" | "abu_dhabi" | "sharjah";

type LineItem = {
  id: string;
  productCode: string;
  quantityRaw: string;
};

const storeOptions: Array<{ label: string; value: StoreKey }> = [
  { label: "Dubai Main", value: "dubai_main" },
  { label: "Abu Dhabi", value: "abu_dhabi" },
  { label: "Sharjah", value: "sharjah" },
];

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function storeLabel(value: StoreKey) {
  return storeOptions.find((s) => s.value === value)?.label ?? value;
}

function clampInt(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, Math.floor(value)));
}

function createReferenceFor(type: MovementType) {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(1 + Math.random() * 999)).padStart(3, "0");
  if (type === "stock_in") return `Purchase Order #PO-${year}-${seq}`;
  if (type === "stock_out") return `Invoice #INV-${year}-${seq}`;
  return `Transfer #TR-${year}-${seq}`;
}

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const maybeMessage = (data as { message?: unknown; error?: unknown }).message
        ?? (data as { message?: unknown; error?: unknown }).error;

      if (typeof maybeMessage === "string" && maybeMessage.trim()) {
        return maybeMessage;
      }
    }

    if (error.response?.status) {
      return `Create entry failed with status ${error.response.status}.`;
    }

    return "Unable to connect to stock ledger service. Please try again.";
  }

  return "Unable to create stock ledger entry. Please try again.";
}

export function useAddStockLedgerEntry() {
  const { codePrefix, getCodeSuffix, normalizeCodeSuffix, formatProductCode, findProductByCode } = useProductCodeLookup();

  const movementTypeOptions = useMemo(
    () => [
      { label: "Stock In", value: "stock_in" },
      { label: "Stock Out", value: "stock_out" },
      { label: "Transfer", value: "transfer" },
    ],
    []
  );

  const storeSelectOptions = useMemo(
    () => storeOptions.map((storeOption) => ({ label: storeOption.label, value: storeOption.value })),
    []
  );

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [movementType, setMovementType] = useState<MovementType>("stock_in");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [lines, setLines] = useState<LineItem[]>([
    {
      id: createId(),
      productCode: "",
      quantityRaw: "1",
    },
  ]);

  const [store, setStore] = useState<StoreKey>("dubai_main");
  const [fromStore, setFromStore] = useState<StoreKey>("dubai_main");
  const [toStore, setToStore] = useState<StoreKey>("abu_dhabi");

  const [reference, setReference] = useState(() => createReferenceFor("stock_in"));
  const [note, setNote] = useState("");

  const [resolvedLines, setResolvedLines] = useState<
    Array<LineItem & { product: Awaited<ReturnType<typeof findProductByCode>>; qtyAbs: number }>
  >([]);

  function updateLine(id: string, patch: Partial<LineItem>) {
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  function addLine() {
    setLines((prev) => [
      ...prev,
      {
        id: createId(),
        productCode: "",
        quantityRaw: "1",
      },
    ]);
  }

  function removeLine(id: string) {
    setLines((prev) => (prev.length <= 1 ? prev : prev.filter((line) => line.id !== id)));
  }

  function typeProductCodeSuffix(id: string, rawSuffix: string) {
    const productCode = formatProductCode(rawSuffix);
    updateLine(id, { productCode });
  }

  const validLineCount = useMemo(
    () => resolvedLines.filter((line) => line.product && line.qtyAbs > 0).length,
    [resolvedLines]
  );

  const totalAbsQuantity = useMemo(
    () => resolvedLines.reduce((acc, line) => acc + (line.qtyAbs > 0 ? line.qtyAbs : 0), 0),
    [resolvedLines]
  );

  const previewEntries = useMemo(() => {
    const out: Array<{ store: string; qty: number; ref: string; type: MovementType; label: string }> = [];

    const filtered = resolvedLines.filter((line) => line.product && line.qtyAbs > 0);
    if (filtered.length === 0) return out;

    if (movementType !== "transfer") {
      for (const line of filtered) {
        const signedQty = movementType === "stock_out" ? -line.qtyAbs : line.qtyAbs;
        out.push({
          store: storeLabel(store),
          qty: signedQty,
          ref: reference,
          type: movementType,
          label: `${line.product!.productCode} - ${line.product!.name}`,
        });
      }
      return out;
    }

    if (fromStore === toStore) return out;

    for (const line of filtered) {
      out.push({
        store: storeLabel(fromStore),
        qty: -line.qtyAbs,
        ref: `${reference} (out)`,
        type: "transfer",
        label: `${line.product!.productCode} - ${line.product!.name}`,
      });
      out.push({
        store: storeLabel(toStore),
        qty: line.qtyAbs,
        ref: `${reference} (in)`,
        type: "transfer",
        label: `${line.product!.productCode} - ${line.product!.name}`,
      });
    }

    return out;
  }, [resolvedLines, movementType, store, fromStore, toStore, reference]);

  const canSave = useMemo(() => {
    if (isSaving) return false;
    if (!date) return false;
    if (validLineCount <= 0) return false;
    if (!reference.trim()) return false;
    if (movementType === "transfer" && fromStore === toStore) return false;
    return true;
  }, [isSaving, date, validLineCount, reference, movementType, fromStore, toStore]);

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({ type: "error", text: "Add at least one product line with quantity, and complete reference + store fields." });
      return;
    }

    const validLines = resolvedLines
      .filter((line) => line.product && line.qtyAbs > 0)
      .map((line) => ({
        productCode: line.productCode,
        quantity: line.qtyAbs,
      }));

    setIsSaving(true);
    try {
      await createStockLedgerEntry({
        movementType,
        date,
        store: movementType === "transfer" ? undefined : storeLabel(store),
        fromStore: movementType === "transfer" ? storeLabel(fromStore) : undefined,
        toStore: movementType === "transfer" ? storeLabel(toStore) : undefined,
        reference,
        note,
        lines: validLines,
      });
      setBanner({ type: "success", text: "Ledger entry created successfully." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function resolveLines() {
      const next = await Promise.all(
        lines.map(async (line) => {
          const fullCode = formatProductCode(line.productCode);
          const product = fullCode ? await findProductByCode(fullCode) : null;

          return {
            ...line,
            product,
            qtyAbs: Math.abs(clampInt(Number(line.quantityRaw), 0, 1_000_000)),
          };
        })
      );

      if (!active) {
        return;
      }

      setResolvedLines(next);
    }

    void resolveLines();

    return () => {
      active = false;
    };
  }, [lines, findProductByCode, formatProductCode]);


  function onMovementChange(next: MovementType) {
    setMovementType(next);
    setReference(createReferenceFor(next));
    setBanner(null);
  }

  function regenerateReference() {
    setReference(createReferenceFor(movementType));
  }

  return {
    banner,
    isSaving,
    movementType,
    date,
    lines,
    store,
    fromStore,
    toStore,
    reference,
    note,
    codePrefix,
    movementTypeOptions,
    storeSelectOptions,
    resolvedLines,
    validLineCount,
    totalAbsQuantity,
    previewEntries,
    canSave,
    setDate,
    setStore,
    setFromStore,
    setToStore,
    setReference,
    setNote,
    updateLine,
    addLine,
    removeLine,
    typeProductCodeSuffix,
    normalizeCodeSuffix,
    getCodeSuffix,
    onMovementChange,
    regenerateReference,
    onSave,
  };
}
