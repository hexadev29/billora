import { useEffect, useState } from "react";
import api from "@/api/axios";

type SettingsBrandingResponse = {
  companyName?: string;
  logoFileName?: string | null;
};

type BrandingCache = {
  companyName: string;
  logoUrl: string | null;
  fetchedAt: number;
};

const BRANDING_CACHE_TTL_MS = 5 * 60 * 1000;

let brandingCache: BrandingCache | null = null;
let brandingRequest: Promise<BrandingCache> | null = null;

function getAssetUrl(path: string | null | undefined) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;

  const baseUrl = api.defaults.baseURL ?? window.location.origin;
  const origin = baseUrl.replace(/\/api\/v1\/?$/, "");
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

function getDefaultBranding() {
  return {
    companyName: "Billora",
    logoUrl: null as string | null,
  };
}

function isBrandingCacheFresh() {
  if (!brandingCache) return false;
  return Date.now() - brandingCache.fetchedAt < BRANDING_CACHE_TTL_MS;
}

async function fetchBrandingData(forceRefresh = false) {
  if (!forceRefresh && isBrandingCacheFresh() && brandingCache) {
    return brandingCache;
  }

  if (!forceRefresh && brandingRequest) {
    return brandingRequest;
  }

  brandingRequest = api
    .get<SettingsBrandingResponse>("/settings")
    .then((response) => {
      const nextCache = {
        companyName: response.data.companyName?.trim() || "Billora",
        logoUrl: getAssetUrl(response.data.logoFileName),
        fetchedAt: Date.now(),
      };

      brandingCache = nextCache;
      return nextCache;
    })
    .catch(() => {
      const fallback = {
        ...getDefaultBranding(),
        fetchedAt: Date.now(),
      };

      brandingCache = fallback;
      return fallback;
    })
    .finally(() => {
      brandingRequest = null;
    });

  return brandingRequest;
}

export function useCompanyBranding() {
  const [companyName, setCompanyName] = useState(
    brandingCache?.companyName || getDefaultBranding().companyName,
  );
  const [logoUrl, setLogoUrl] = useState<string | null>(
    brandingCache?.logoUrl ?? getDefaultBranding().logoUrl,
  );

  useEffect(() => {
    let active = true;

    async function fetchBranding() {
      const branding = await fetchBrandingData();
      if (!active) return;

      setCompanyName(branding.companyName);
      setLogoUrl(branding.logoUrl);
    }

    void fetchBranding();

    return () => {
      active = false;
    };
  }, []);

  return {
    companyName,
    logoUrl,
  };
}
