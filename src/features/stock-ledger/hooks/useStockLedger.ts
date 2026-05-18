import { useDeferredValue, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { type MovementType } from "../../types/ledger.type";
import { createStockLedgerEntry, listStockLedger } from "../api/stockLedgerApi";
import type { LedgerEntry } from "../../types/ledger.type";

type MovementFilter = MovementType | "all";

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

  return "Failed to load stock ledger.";
}

export function useStockLedger() {
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [movementType, setMovementType] = useState<MovementFilter>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [totalEntries, setTotalEntries] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchLedger() {
    setIsLoading(true);
    setError(null);

    try {
      const result = await listStockLedger({
        q: deferredSearch.trim() || undefined,
        movementType: movementType === "all" ? undefined : movementType,
        from: dateFrom || undefined,
        to: dateTo || undefined,
        page: 0,
        size: 100,
      });

      setEntries(result.entries);
      setTotalEntries(result.totalElements);
    } catch (error) {
      setEntries([]);
      setTotalEntries(0);
      setError(getAxiosErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchLedger();
  }, [deferredSearch, movementType, dateFrom, dateTo]);

  function exportCsv() {
    const header = [
      "date",
      "productCode",
      "productName",
      "movementType",
      "quantity",
      "reference",
      "store",
    ];

    const rows = entries.map((entry) => [
      entry.date,
      entry.productCode,
      entry.productName,
      entry.movementType,
      String(entry.quantity),
      entry.reference,
      entry.store,
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `stock-ledger-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }

  async function importCsv(file: File) {
    setError(null);
    setIsImporting(true);

    try {
      const text = await file.text();
      const [, ...rawLines] = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      for (const rawLine of rawLines) {
        const columns = rawLine
          .split(",")
          .map((part) => part.trim().replace(/^"|"$/g, "").replace(/""/g, '"'));

        const [
          date,
          productCode,
          ,
          movement,
          quantity,
          reference,
          storeName,
        ] = columns;

        const normalizedMovement =
          movement === "stock_in" || movement === "stock_out" || movement === "transfer"
            ? movement
            : "stock_in";

        const numericQuantity = Math.abs(Number(quantity ?? 0));
        if (!date || !productCode || !reference || !storeName || numericQuantity <= 0) {
          continue;
        }

        await createStockLedgerEntry({
          movementType: normalizedMovement,
          date,
          store: normalizedMovement === "transfer" ? undefined : storeName,
          fromStore: normalizedMovement === "transfer" ? storeName : undefined,
          toStore: normalizedMovement === "transfer" ? `${storeName} (To)` : undefined,
          reference,
          lines: [
            {
              productCode,
              quantity: numericQuantity,
            },
          ],
        });
      }

      await fetchLedger();
    } catch (error) {
      setError(getAxiosErrorMessage(error));
    } finally {
      setIsImporting(false);
    }
  }

  return {
    entries,
    filteredEntries: entries,
    totalEntries,
    isLoading,
    error,
    search,
    setSearch,
    movementType,
    setMovementType,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    isImporting,
    refetchLedger: fetchLedger,
    exportCsv,
    importCsv,
  };
}
