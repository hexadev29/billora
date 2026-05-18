import { type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FileText,
  Mail,
  Phone,
  Shield,
  SlidersHorizontal,
  User as UserIcon,
  Users,
} from "lucide-react";
import type { UserRole } from "../../types/user.types";
import { useAddUserForm } from "../hooks/useAddUserForm";
import AppSelect from "@/shared/components/AppSelect";
import { formatPermissionLabel } from "@/shared/access";

const inputBase =
  "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15";

const labelBase = "text-sm text-white/70 font-medium";

type Status = "active" | "inactive";
type DocumentType = "emirates_id" | "passport";

function Panel({ title, subtitle, icon, children }: { title: string; subtitle?: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">{icon}</div>
        <div>
          <div className="text-lg font-semibold text-white">{title}</div>
          {subtitle ? <div className="text-sm text-white/50">{subtitle}</div> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function AddUserPage() {
  const navigate = useNavigate();
  const {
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
  } = useAddUserForm();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Add User</h1>
          <p className="text-[#878787] font-semibold mt-1">Create a team member with role-based permissions and a live access preview</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <Link
            to="/app/users"
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <Users size={18} />
            Users
          </Link>

          <button
            onClick={onSave}
            disabled={!canSave}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
              (canSave ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
            }
          >
            <CheckCircle2 size={18} />
            {isSaving ? "Saving..." : "Save User"}
          </button>
        </div>
      </div>

      {banner && (
        <div className="bg-[#141414] border border-white/5 rounded-2xl px-5 py-4">
          <div className="text-sm text-white/80">{banner.text}</div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Panel
            title="User Identity"
            subtitle="Name and email used for login and notifications"
            icon={<UserIcon className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>Full Name</div>
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputBase} placeholder="e.g., Sarah Al Maktoum" />
                <div className="text-xs text-white/40">Minimum 3 characters.</div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Email</div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputBase + " pl-11"}
                    placeholder="name@company.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Contact Number</div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className={inputBase + " pl-11"}
                    placeholder="e.g., +971 50 123 4567"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </div>
                <div className="text-xs text-white/40">Use country code if available.</div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Date of Birth</div>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className={inputBase + " pl-11"}
                    type="date"
                    autoComplete="bday"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Document Type</div>
                <AppSelect
                  value={documentType}
                  onChange={(next) => setDocumentType(next as DocumentType)}
                  options={[
                    { label: "Emirates ID", value: "emirates_id" },
                    { label: "Passport", value: "passport" },
                  ]}
                  className="w-full"
                  searchable={false}
                />
                <div className="text-xs text-white/40">Used for identity verification and compliance.</div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>{documentType === "emirates_id" ? "Emirates ID Number" : "Passport Number"}</div>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    className={inputBase + " pl-11"}
                    placeholder={documentType === "emirates_id" ? "784-XXXX-XXXXXXX-X" : "e.g., N1234567"}
                    autoComplete="off"
                  />
                </div>
                <div className="text-xs text-white/40">
                  {documentType === "emirates_id" ? "Expected 15 digits (hyphens allowed)." : "Minimum 6 characters."}
                </div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Role</div>
                <AppSelect
                  value={role}
                  onChange={(next) => setRoleWithDefaults(next as UserRole)}
                  options={[
                    { label: "Owner", value: "owner" },
                    { label: "Shop User", value: "shop_user" },
                  ]}
                  className="w-full"
                  searchable={false}
                />
                <div className="text-xs text-white/40">Owner always has Full Access.</div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Status</div>
                <AppSelect
                  value={status}
                  onChange={(next) => setStatus(next as Status)}
                  options={[
                    { label: "Active", value: "active" },
                    { label: "Inactive", value: "inactive" },
                  ]}
                  className="w-full"
                  searchable={false}
                />
              </div>
            </div>
          </Panel>

          <Panel
            title="Access & Permissions"
            subtitle="Assign what this user can do inside the system"
            icon={<SlidersHorizontal className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <div className={labelBase}>Permissions</div>
                {role === "owner" ? (
                  <div className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white/70">
                    Owner permissions are locked to <span className="text-white font-semibold">Full Access</span>.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {permissionOptions.map((p) => {
                      const active = permissions.includes(p);
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => togglePermission(p)}
                          className={
                            "px-3 py-2 rounded-xl text-sm border transition " +
                            (active ? "bg-white/10 border-white/10 text-white" : "bg-black/20 border-white/5 text-white/60 hover:text-white")
                          }
                        >
                          {permissionLabels[p]}
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="text-xs text-white/40">Pick only what’s needed. You can edit later.</div>
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-white/60">Effective Access</div>
                  <Shield size={16} className="text-white/40" />
                </div>
                <div className="mt-2 text-sm text-white/80">
                  {effectivePermissions.length
                    ? effectivePermissions.map(formatPermissionLabel).join(", ")
                    : "—"}
                </div>
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="text-sm text-white/60">Account State</div>
                <div className="mt-2 text-sm text-white/80">
                  {status === "active" ? "User can sign in" : "User cannot sign in"}
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Preview</div>
              <div className="text-sm text-white/50 mt-1">How this user will appear in the list</div>

              <div className="mt-5 bg-black/30 border border-white/5 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-white font-semibold truncate">{name.trim() || "New User"}</div>
                    <div className="text-sm text-white/50 truncate">{email.trim() || "email@company.com"}</div>
                  </div>
                  <div
                    className={
                      "px-3 py-1 rounded-full text-xs border " +
                      (status === "active" ? "bg-white/10 border-white/10 text-white" : "bg-black/20 border-white/5 text-white/60")
                    }
                  >
                    {status}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Role</div>
                    <div className="text-sm text-white font-semibold mt-1">{role === "owner" ? "Owner" : "Shop User"}</div>
                  </div>
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Permissions</div>
                    <div className="text-sm text-white font-semibold mt-1">{effectivePermissions.length}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Contact</div>
                    <div className="text-sm text-white font-semibold mt-1 truncate">{contactNumber.trim() || "—"}</div>
                  </div>
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">DOB</div>
                    <div className="text-sm text-white font-semibold mt-1">{dob || "—"}</div>
                  </div>
                </div>

                <div className="mt-3 bg-[#171717] border border-white/5 rounded-2xl p-4">
                  <div className="text-xs text-white/50">Document</div>
                  <div className="text-sm text-white font-semibold mt-1">
                    {documentType === "emirates_id" ? "Emirates ID" : "Passport"}
                    {documentNumber.trim()
                      ? ` • ****${documentNumber.trim().slice(-4)}`
                      : " • —"}
                  </div>
                </div>

                <div className="mt-4 text-sm text-white/60">
                  {effectivePermissions.length ? (
                    <span className="text-white/70">
                      {effectivePermissions.map(formatPermissionLabel).join(" • ")}
                    </span>
                  ) : (
                    "No permissions selected"
                  )}
                </div>
              </div>

              <div className="mt-5 text-xs text-white/40">Creates a real user via API and emails login credentials.</div>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Checks</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Name</div>
                  <div className={checks.nameOk ? "text-white" : "text-white/40"}>{checks.nameOk ? "OK" : "Missing"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Email</div>
                  <div className={checks.emailOk ? "text-white" : "text-white/40"}>{checks.emailOk ? "OK" : "Missing"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Contact</div>
                  <div className={checks.contactOk ? "text-white" : "text-white/40"}>{checks.contactOk ? "OK" : "Missing"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">DOB</div>
                  <div className={checks.dobOk ? "text-white" : "text-white/40"}>{checks.dobOk ? "OK" : "Missing"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Document</div>
                  <div className={checks.documentOk ? "text-white" : "text-white/40"}>{checks.documentOk ? "OK" : "Invalid"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Permissions</div>
                  <div className={checks.permsOk ? "text-white" : "text-white/40"}>{checks.permsOk ? "OK" : "Missing"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
