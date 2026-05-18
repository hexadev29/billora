import { useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "@/api/axios";
import type { AppPermission } from "@/shared/access";
import {
  APP_PERMISSIONS,
  buildPermissionBitmask,
  formatPermissionLabel,
  getAssignablePermissions,
} from "@/shared/access";
import type { UserRole } from "../../types/user.types";
import { mockUsers } from "../../data/mockUsers";

type Banner = null | { type: "success" | "error"; text: string };

type Status = "active" | "inactive";

type DocumentType = "emirates_id" | "passport";

const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

function toApiRole(role: UserRole) {
  return role === "owner" ? "OWNER" : "SHOP_USER";
}

function toApiStatus(status: Status) {
  return status === "active" ? "Active" : "Inactive";
}

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const payload = error.response?.data;

    if (payload && typeof payload === "object") {
      const message = (payload as { message?: unknown; error?: unknown }).message
        ?? (payload as { message?: unknown; error?: unknown }).error;

      if (Array.isArray(message)) {
        const first = message.find((item) => typeof item === "string" && item.trim().length > 0);
        if (typeof first === "string") return first;
      }

      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }

    if (error.response?.status === 401) {
      return "Session expired. Please login again.";
    }
  }

  return "Failed to create user. Please try again.";
}

function isEmail(value: string) {
  const v = value.trim();
  return v.includes("@");
}

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function isValidDocument(docType: DocumentType, docNumberRaw: string) {
  const docNumber = docNumberRaw.trim();
  if (!docNumber) return false;

  if (docType === "emirates_id") {
    const digits = onlyDigits(docNumber);
    return digits.length === 15;
  }

  return docNumber.length >= 6;
}

export function useAddUserForm() {
  const permissionOptions = useMemo(() => {
    const all = new Set<AppPermission>(getAssignablePermissions());
    for (const user of mockUsers) {
      for (const permission of user.permissions) {
        all.add(permission);
      }
    }
    return Array.from(all);
  }, []);

  const permissionLabels = useMemo(
    () =>
      permissionOptions.reduce<Record<AppPermission, string>>((acc, permission) => {
        acc[permission] = formatPermissionLabel(permission);
        return acc;
      }, {} as Record<AppPermission, string>),
    [permissionOptions]
  );

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("shop_user");
  const [status, setStatus] = useState<Status>("active");

  const [contactNumber, setContactNumber] = useState("");
  const [dob, setDob] = useState("");
  const [documentType, setDocumentType] = useState<DocumentType>("emirates_id");
  const [documentNumber, setDocumentNumber] = useState("");

  const [permissions, setPermissions] = useState<AppPermission[]>([
    APP_PERMISSIONS.CREATE_INVOICE,
  ]);

  const effectivePermissions = useMemo(() => {
    if (role === "owner") return [APP_PERMISSIONS.FULL_ACCESS];
    return permissions;
  }, [role, permissions]);

  const checks = useMemo(() => {
    const nameOk = name.trim().length >= 3;
    const emailOk = isEmail(email);
    const permsOk = role === "owner" ? true : effectivePermissions.length > 0;

    const phoneDigits = onlyDigits(contactNumber);
    const contactOk = phoneDigits.length >= 7;
    const dobOk = Boolean(dob);
    const documentOk = isValidDocument(documentType, documentNumber);

    return { nameOk, emailOk, permsOk, contactOk, dobOk, documentOk };
  }, [name, email, role, effectivePermissions.length, contactNumber, dob, documentType, documentNumber]);

  const canSave = useMemo(() => {
    if (isSaving) return false;
    if (!checks.nameOk) return false;
    if (!checks.emailOk) return false;
    if (!checks.permsOk) return false;
    if (!checks.contactOk) return false;
    if (!checks.dobOk) return false;
    if (!checks.documentOk) return false;
    return true;
  }, [isSaving, checks]);

  function setRoleWithDefaults(nextRole: UserRole) {
    setRole(nextRole);

    if (nextRole === "owner") {
      setPermissions([]);
      return;
    }

    setPermissions((prev) => {
      if (prev.length > 0) return prev;
      return [permissionOptions[0] ?? APP_PERMISSIONS.CREATE_INVOICE];
    });
  }

  function togglePermission(permission: AppPermission) {
    setPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((item) => item !== permission)
        : [...prev, permission]
    );
  }

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({ type: "error", text: "Fill required fields (contact, DOB, document) and assign at least one permission." });
      return;
    }

    const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (!accessToken) {
      setBanner({ type: "error", text: "Authentication token missing. Please login again." });
      return;
    }

    setIsSaving(true);
    try {
      const perms = role === "owner"
        ? 0
        : buildPermissionBitmask(effectivePermissions);

      await api.post(
        "/users",
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: contactNumber.trim(),
          dob,
          documentType,
          documentId: documentNumber.trim(),
          role: toApiRole(role),
          status: toApiStatus(status),
          perms,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setBanner({ type: "success", text: "User created successfully. Credentials have been emailed." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    permissionOptions,
    permissionLabels,
    banner,
    isSaving,
    name,
    setName,
    email,
    setEmail,
    role,
    setRoleWithDefaults,
    status,
    setStatus,
    contactNumber,
    setContactNumber,
    dob,
    setDob,
    documentType,
    setDocumentType,
    documentNumber,
    setDocumentNumber,
    permissions,
    effectivePermissions,
    checks,
    canSave,
    togglePermission,
    onSave,
  };
}
