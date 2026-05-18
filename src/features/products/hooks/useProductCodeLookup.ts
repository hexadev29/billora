import { useCallback } from "react";
import api from "@/api/axios";

const codePrefix = "C/";

export type ProductLookupItem = {
  id: string;
  productCode: string;
  name: string;
  category: string;
  costPrice: number;
  openingStock: number;
  reorderLevel: number;
  unit: string;
  status: "ACTIVE" | "INACTIVE";
};

const productLookupCache = new Map<string, ProductLookupItem | null>();
const inFlightProductLookups = new Map<string, Promise<ProductLookupItem | null>>();

function normalizeCodeSuffix(rawValue: string) {
  return rawValue.toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

function formatProductCode(suffix: string) {
  const normalizedSuffix = normalizeCodeSuffix(suffix);
  return normalizedSuffix ? `${codePrefix}${normalizedSuffix}` : "";
}

function getCodeSuffix(fullCode: string) {
  if (!fullCode) return "";
  if (fullCode.startsWith(codePrefix)) return fullCode.slice(codePrefix.length);
  return fullCode;
}

function isFullProductCode(value: string) {
  return value.trim().toUpperCase().startsWith(codePrefix);
}

// Shared product-code lookup used by invoice, purchase-order, and stock-ledger flows.
export function useProductCodeLookup() {
  const findProductByCode = useCallback(async (code: string) => {
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode) return null;

    if (productLookupCache.has(normalizedCode)) {
      return productLookupCache.get(normalizedCode) ?? null;
    }

    const existingRequest = inFlightProductLookups.get(normalizedCode);
    if (existingRequest) {
      return existingRequest;
    }

    const request = api
      .get("/products", {
        params: {
          page: 0,
          size: 100,
          q: normalizedCode,
        },
      })
      .then((response) => {
        const content = Array.isArray(response.data?.content) ? response.data.content : [];
        const matched =
          content.find(
            (item: ProductLookupItem) => item.productCode.toUpperCase() === normalizedCode,
          ) ?? null;

        productLookupCache.set(normalizedCode, matched);
        return matched;
      })
      .catch(() => {
        productLookupCache.set(normalizedCode, null);
        return null;
      })
      .finally(() => {
        inFlightProductLookups.delete(normalizedCode);
      });

    inFlightProductLookups.set(normalizedCode, request);
    return request;
  }, []);

  const findProductBySuffix = useCallback(
    async (suffix: string) => {
      const code = formatProductCode(suffix);
      if (!code) return null;
      return findProductByCode(code);
    },
    [findProductByCode]
  );

  return {
    codePrefix,
    normalizeCodeSuffix,
    isFullProductCode,
    formatProductCode,
    getCodeSuffix,
    findProductByCode,
    findProductBySuffix,
  };
}
