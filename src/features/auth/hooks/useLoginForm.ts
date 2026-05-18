import { useMemo, useState } from "react";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import { useAuth } from "@/features/auth/context/useAuth";
import { clearAccessToken, setAccessToken } from "../context/authStorage";
import type { AuthUser } from "../context/auth.types";
import {
  APP_PERMISSIONS,
  decodePermissionBitmask,
  normalizeRole,
} from "@/shared/access";

export type Banner = null | { type: "success" | "error"; text: string };
export type Step = "credentials" | "otp" | "done";

const PENDING_STORES_STORAGE_KEY = "billora_pending_stores";
const MOCK_ACCESS_TOKEN = "mock-access-token";
const MOCK_LOGIN_CONFIG = {
  enabled:
    String(import.meta.env.VITE_ENABLE_MOCK_AUTH ?? "true").toLowerCase() !==
    "false",
  email: "demo@billora.app",
  password: "Demo@123",
  otp: "123456",
  userId: "mock-owner-1",
  name: "Billora Demo Owner",
} as const;

type LoginResponse = {
  success?: boolean;
  message?: string;
  email?: string;
};

type VerifyOtpResponse = {
  success?: boolean;
  message?: string;
  accessToken?: string;
  stores?: unknown[];
};

type StoreForSelection = {
  storeId: string;
  storeName: string;
  role: string;
};

function extractPendingEmailFromLoginResponse(payload: unknown, fallbackEmail: string): string {
  if (!payload || typeof payload !== "object") return fallbackEmail;

  const root = payload as Record<string, unknown>;
  const emailValue = root.email;

  if (typeof emailValue === "string" && emailValue.trim()) {
    return emailValue.trim();
  }

  return fallbackEmail;
}

function extractAccessTokenFromVerifyOtpResponse(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as Record<string, unknown>;
  const token = root.accessToken;
  return typeof token === "string" && token.trim() ? token.trim() : null;
}

function extractStoresFromVerifyOtpResponse(payload: unknown): StoreForSelection[] {
  if (!payload || typeof payload !== "object") return [];

  const root = payload as Record<string, unknown>;
  const storesRaw = root.stores;
  if (!Array.isArray(storesRaw)) return [];

  return storesRaw
    .map((item, index): StoreForSelection | null => {
      if (!item || typeof item !== "object") return null;

      const store = item as Record<string, unknown>;

      const storeId  =
        typeof store.storeId === "string" && store.storeId.trim()
          ? store.storeId.trim()
          : `STORE-${index + 1}`;

      const storeName =
        typeof store.storeName === "string" && store.storeName.trim()
          ? store.storeName.trim()
          : "Unnamed Store";

      const role =
        typeof store.role === "string" && store.role.trim()
          ? store.role.trim()
          : "Branch";

      return {
        storeId: storeId,
        storeName: storeName,
        role: role,
      };
    })
    .filter((item): item is StoreForSelection => item !== null);
}


function buildUserFromMe(payload: unknown): AuthUser | null {
  if (!payload || typeof payload !== "object") return null;

  const data = payload as Record<string, unknown>;
  const roleValue = data.role;
  const userIdValue = data.userId;
  const nameValue = data.name;
  const emailValue = data.email;
  const storeIdValue = data.storeId;
  const permsValue = data.perms;

  if (typeof roleValue !== "string" || !roleValue.trim()) return null;

  const role = normalizeRole(roleValue);
  const permissions =
    role === "owner"
      ? [APP_PERMISSIONS.FULL_ACCESS]
      : decodePermissionBitmask(roleValue, typeof permsValue === "number" ? permsValue : null);

  return {
    role,
    permissions,
    id:
      typeof userIdValue === "string" || typeof userIdValue === "number"
        ? userIdValue
        : undefined,
    name:
      typeof nameValue === "string" && nameValue.trim()
        ? nameValue
        : typeof emailValue === "string"
          ? emailValue
          : undefined,
    email: typeof emailValue === "string" ? emailValue : undefined,
    storeId:
      typeof storeIdValue === "string" && storeIdValue.trim()
        ? storeIdValue
        : undefined,
  };
}

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const maybeMessage = (data as { message?: unknown; error?: unknown }).message ?? (data as { message?: unknown; error?: unknown }).error;
      if (typeof maybeMessage === "string" && maybeMessage.trim()) return maybeMessage;
    }

    if (error.response?.status) {
      return `Login failed with status ${error.response.status}.`;
    }

    return "Unable to connect to auth server. Please check backend and try again.";
  }

  return "Unable to complete login. Please try again.";
}

function isMockCredentialMatch(loginValue: string, passwordValue: string): boolean {
  if (!MOCK_LOGIN_CONFIG.enabled) return false;

  return (
    loginValue.trim().toLowerCase() === MOCK_LOGIN_CONFIG.email.toLowerCase() &&
    passwordValue === MOCK_LOGIN_CONFIG.password
  );
}

function isMockPendingEmail(emailValue: string): boolean {
  if (!MOCK_LOGIN_CONFIG.enabled) return false;
  return emailValue.trim().toLowerCase() === MOCK_LOGIN_CONFIG.email.toLowerCase();
}

export function useLoginForm() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [banner, setBanner] = useState<Banner>(null);

  const [step, setStep] = useState<Step>("credentials");
  const [otp, setOtp] = useState("");
  const [otpTarget, setOtpTarget] = useState<string>("");
  const [pendingEmail, setPendingEmail] = useState("");

  const isMockOtpFlow = useMemo(
    () => isMockPendingEmail(pendingEmail),
    [pendingEmail]
  );

  const canSubmitCredentials = useMemo(
    () => login.trim().length > 0 && password.length > 0 && !isSending,
    [login, password, isSending]
  );

  const canVerifyOtp = useMemo(
    () => otp.trim().length === 6 && !isSending,
    [otp, isSending]
  );

  async function onSubmitCredentials(e: React.FormEvent) {
    e.preventDefault();
    setBanner(null);

    const normalizedLogin = login.trim();

    if (!normalizedLogin || !password) {
      setBanner({ type: "error", text: "Enter your login and password." });
      return;
    }

    if (isMockCredentialMatch(normalizedLogin, password)) {
      setPendingEmail(MOCK_LOGIN_CONFIG.email);
      setOtpTarget(MOCK_LOGIN_CONFIG.email);
      setStep("otp");
      setOtp("");
      setBanner({
        type: "success",
        text: `Mock OTP generated: ${MOCK_LOGIN_CONFIG.otp}`,
      });
      return;
    }

    setIsSending(true);

    try {
      const res = await api.post<LoginResponse>("/auth/login", {
        email: normalizedLogin,
        password,
      });
      const resolvedEmail = extractPendingEmailFromLoginResponse(res.data, normalizedLogin);
      if (res.data.success !== true) {
        setBanner({
          type: "error",
          text: typeof res.data.message === "string" && res.data.message.trim()
            ? res.data.message
            : "Login failed. Please try again.",
        });
        setIsSending(false);
        return;
      }
      setPendingEmail(resolvedEmail);
      setOtpTarget(resolvedEmail);
      setStep("otp");
      setOtp("");
      setBanner({ type: "success", text: "OTP sent. Enter the 6-digit code to verify." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      setIsSending(false);
      return;
    }

    setIsSending(false);
  }

  async function onVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setBanner(null);

    if (otp.trim().length !== 6) {
      setBanner({ type: "error", text: "Enter the 6-digit OTP." });
      return;
    }

    if (!pendingEmail.trim()) {
      setIsSending(false);
      setBanner({ type: "error", text: "Login session expired. Please sign in again." });
      setStep("credentials");
      return;
    }

    if (isMockPendingEmail(pendingEmail)) {
      if (otp.trim() !== MOCK_LOGIN_CONFIG.otp) {
        setBanner({
          type: "error",
          text: `Invalid mock OTP. Use ${MOCK_LOGIN_CONFIG.otp}.`,
        });
        return;
      }

      setAccessToken(MOCK_ACCESS_TOKEN);
      setStep("done");
      setUser({
        role: "owner",
        permissions: [APP_PERMISSIONS.FULL_ACCESS],
        id: MOCK_LOGIN_CONFIG.userId,
        name: MOCK_LOGIN_CONFIG.name,
        email: MOCK_LOGIN_CONFIG.email,
      });
      setBanner({
        type: "success",
        text: "Mock OTP verified. Redirecting to dashboard...",
      });
      navigate("/app/dashboard");
      return;
    }

    setIsSending(true);

    let verifyPayload: VerifyOtpResponse | unknown;

    try {
      const res = await api.post<VerifyOtpResponse>("/auth/verify-otp", {
        email: pendingEmail,
        otp: otp.trim(),
      });
      verifyPayload = res.data;
      if (
        verifyPayload &&
        typeof verifyPayload === "object" &&
        "success" in verifyPayload &&
        verifyPayload.success === false
      ) {
        const payloadWithMessage = verifyPayload as { message?: unknown };

        const message =
          typeof payloadWithMessage.message === "string" &&
          payloadWithMessage.message.trim()
            ? payloadWithMessage.message
            : "OTP verification failed.";

        setIsSending(false);
        setBanner({ type: "error", text: message });
        return;
      }
    } catch (error) {
      setIsSending(false);
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      return;
    }

    const accessToken = extractAccessTokenFromVerifyOtpResponse(verifyPayload);

    if (accessToken) {
      // Persist token and attach to future requests before calling /me
      setAccessToken(accessToken);

      let resolvedUser: AuthUser | null = null;

      try {
        const meRes = await api.get("/auth/me");
        resolvedUser = buildUserFromMe(meRes.data);
      } catch (error) {
        setIsSending(false);
        setBanner({ type: "error", text: getAxiosErrorMessage(error) });
        return;
      }

      if (!resolvedUser) {
        setIsSending(false);
        setBanner({ type: "error", text: "Could not load user profile. Please try again." });
        return;
      }

      setIsSending(false);
      setStep("done");
      setUser(resolvedUser);

      if (resolvedUser.role === "owner") {
        navigate("/app/dashboard");
        return;
      }

      navigate("/select-store");
      return;
    }

    const stores = extractStoresFromVerifyOtpResponse(verifyPayload);

    clearAccessToken();
    localStorage.setItem(PENDING_STORES_STORAGE_KEY, JSON.stringify(stores));
    setUser({
      role: "shop_user",
      permissions: [],
      email: pendingEmail,
      name: pendingEmail,
    });

    setIsSending(false);
    setStep("done");
    setBanner({
      type: stores.length > 0 ? "success" : "error",
      text: stores.length > 0
        ? "OTP verified. Select a store to continue."
        : "OTP verified, but no stores are assigned to this user yet.",
    });
    navigate("/select-store");
  }

  function onTypeOtp(rawValue: string) {
    setOtp(rawValue.replace(/\D/g, "").slice(0, 6));
  }

  function fillMockCredentials() {
    setLogin(MOCK_LOGIN_CONFIG.email);
    setPassword(MOCK_LOGIN_CONFIG.password);
    setBanner({
      type: "success",
      text: "Mock credentials filled. Click Login & Send OTP.",
    });
  }

  async function resendOtp() {
    setBanner({
      type: "error",
      text: "Resend OTP is not implemented yet. Please go back and login again.",
    });
  }

  function changeLogin() {
    setStep("credentials");
    setOtp("");
    setPendingEmail("");
    setBanner(null);
  }

  function backToLogin() {
    setStep("credentials");
    setOtp("");
    setBanner(null);
    setPassword("");
    setPendingEmail("");
  }

  return {
    login,
    setLogin,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isSending,
    banner,
    step,
    otp,
    otpTarget,
    canSubmitCredentials,
    canVerifyOtp,
    onSubmitCredentials,
    onVerifyOtp,
    onTypeOtp,
    resendOtp,
    changeLogin,
    backToLogin,
    mockLoginEnabled: MOCK_LOGIN_CONFIG.enabled,
    mockLoginEmail: MOCK_LOGIN_CONFIG.email,
    mockLoginPassword: MOCK_LOGIN_CONFIG.password,
    mockOtp: MOCK_LOGIN_CONFIG.otp,
    isMockOtpFlow,
    fillMockCredentials,
  };
}
