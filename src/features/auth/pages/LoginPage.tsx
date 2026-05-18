import type { ReactNode } from "react";
import { Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { useLoginForm } from "../hooks/useLoginForm";

const inputBase =
    "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15";

function IconBadge({ icon }: { icon: ReactNode }) {
    return (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-black/20 border border-white/5 flex items-center justify-center">
            {icon}
        </div>
    );
}

function StepPill({ active, label, index }: { active: boolean; label: string; index: number }) {
    return (
        <div
            className={
                "flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition " +
                (active ? "bg-white/10 border-white/10 text-white" : "bg-black/20 border-white/5 text-white/50")
            }
        >
            <div
                className={
                    "w-6 h-6 rounded-lg flex items-center justify-center border " +
                    (active ? "bg-white/90 text-black border-white/10" : "bg-white/5 text-white/60 border-white/5")
                }
            >
                {index}
            </div>
            <div className="whitespace-nowrap">{label}</div>
        </div>
    );
}

function InfoCard({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
            <div className="text-white font-semibold">{title}</div>
            <div className="text-sm text-white/50 mt-1">{description}</div>
        </div>
    );
}

export default function LoginPage() {
    const {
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
        mockLoginEnabled,
        mockLoginEmail,
        mockLoginPassword,
        mockOtp,
        isMockOtpFlow,
        fillMockCredentials,
    } = useLoginForm();

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="min-h-screen grid md:grid-cols-2">
                <div className="relative overflow-hidden p-10 flex flex-col justify-between">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.08),transparent_50%)]" />
                    <div className="absolute inset-0 bg-black" style={{ opacity: 0.5 }} />
                    <div className="absolute inset-0 opacity-[0.10] bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-size-[72px_72px]" />

                    <div className="relative">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-[#141414] flex items-center justify-center border border-white/5">
                                <ShieldCheck className="text-white/80" size={22} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold">Billora</div>
                                <div className="text-sm text-white/50">Retail & Billing Management</div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <div className="text-5xl font-bold leading-tight">Secure Access</div>
                            <div className="text-white/60 mt-4 max-w-xl">
                                Advanced billing operations deserve secure sign-in. Verify your login via OTP before entering the workspace.
                            </div>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                                    <div className="text-white font-semibold">Role-based</div>
                                    <div className="text-sm text-white/50 mt-1">Owner / Store / Staff access tiers</div>
                                </div>
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                                    <div className="text-white font-semibold">Audit-ready</div>
                                    <div className="text-sm text-white/50 mt-1">Invoice trails & activity tracking</div>
                                </div>
                                <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                                    <div className="text-white font-semibold">Fast flows</div>
                                    <div className="text-sm text-white/50 mt-1">Designed for daily operations</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 max-w-2xl">
                            <div className="text-xs text-white/50 font-semibold tracking-widest">WHAT YOU GET</div>
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoCard
                                    title="Invoice control"
                                    description="Create, track, and analyze invoices with a high-contrast dashboard UI."
                                />
                                <InfoCard
                                    title="Store visibility"
                                    description="See performance per branch and keep stock movement under control."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="flex items-center justify-between gap-4">
                            {/* <div className="text-xs text-white/40">Full-page login • Dark dashboard theme • OTP verification (mock)</div> */}
                            <div className="hidden sm:flex items-center gap-2 text-xs text-white/40">
                                <span className="px-3 py-2 rounded-xl bg-black/20 border border-white/5">UAE-ready</span>
                                <span className="px-3 py-2 rounded-xl bg-black/20 border border-white/5">VAT</span>
                                <span className="px-3 py-2 rounded-xl bg-black/20 border border-white/5">Multi-store</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 md:p-12 flex items-center justify-center">
                    <div className="w-full max-w-xl">
                        <div className="bg-[#141414] border border-white/5 rounded-3xl p-8 md:p-10">
                            <div className="flex items-center justify-between gap-4">
                                <div className="text-xs text-white/50 font-semibold tracking-widest">SECURE SIGN-IN</div>
                                <div className="flex items-center gap-2">
                                    <span className="px-3 py-2 rounded-xl bg-black/20 border border-white/5 text-xs text-white/50">OTP</span>
                                    <span className="px-3 py-2 rounded-xl bg-black/20 border border-white/5 text-xs text-white/50">Email</span>
                                </div>
                            </div>
                        <div>
                            <h1 className="text-3xl font-bold">Login</h1>
                            <p className="text-[#878787] font-semibold mt-1">
                                {step === "credentials"
                                    ? "Enter your login and password to receive an OTP"
                                    : step === "otp"
                                        ? `Enter the OTP sent to ${otpTarget || login.trim() || "your email"}`
                                        : "Verification complete"}
                            </p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <StepPill active={step === "credentials"} label="Credentials" index={1} />
                            <StepPill active={step === "otp"} label="OTP Verify" index={2} />
                            <StepPill active={step === "done"} label="Access" index={3} />
                        </div>

                        {banner && (
                            <div className="mt-6 border border-white/5 rounded-2xl px-5 py-4 bg-black/20">
                                <div className="text-sm text-white/80">{banner.text}</div>
                            </div>
                        )}

                        {step === "credentials" && (
                            <form onSubmit={onSubmitCredentials} className="mt-6 space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm text-white/70 font-medium">Login</label>
                                    <div className="relative group">
                                        <IconBadge icon={<Mail className="text-white/60" size={18} />} />
                                        <input
                                            value={login}
                                            onChange={(e) => setLogin(e.target.value)}
                                            className={inputBase + " pl-14 group-focus-within:border-white/15"}
                                            placeholder="email@company.com"
                                            autoComplete="username"
                                        />
                                    </div>
                                    <div className="text-xs text-white/40">We’ll send your OTP to this email.</div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm text-white/70 font-medium">Password</label>
                                    <div className="relative group">
                                        <IconBadge icon={<Lock className="text-white/60" size={18} />} />
                                        <input
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className={inputBase + " pl-14 pr-12 group-focus-within:border-white/15"}
                                            placeholder="••••••••"
                                            type={showPassword ? "text" : "password"}
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl hover:bg-white/5 flex items-center justify-center"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} className="text-white/50" />
                                            ) : (
                                                <Eye size={18} className="text-white/50" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!canSubmitCredentials}
                                    className={
                                        "w-full h-11 rounded-xl text-base transition-all flex items-center justify-center gap-2 " +
                                        (canSubmitCredentials
                                            ? "bg-white/90 text-black hover:bg-white/60"
                                            : "bg-white/20 text-white/50 cursor-not-allowed")
                                    }
                                >
                                    {isSending && <Loader2 className="animate-spin" size={18} />}
                                    {isSending ? "Sending OTP..." : "Login & Send OTP"}
                                </button>

                                {mockLoginEnabled && (
                                    <div className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4 space-y-3">
                                        <div className="flex items-center justify-between gap-3">
                                            <div>
                                                <div className="text-sm text-white font-semibold">Mock Resume Demo</div>
                                                <div className="text-xs text-white/50 mt-1">Use these values to show login and OTP flow instantly.</div>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={fillMockCredentials}
                                                className="h-9 px-3 rounded-xl text-xs transition-all bg-white/10 hover:bg-white/20 text-white"
                                            >
                                                Fill Demo Data
                                            </button>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-2 text-xs text-white/70">
                                            <div className="rounded-lg bg-black/30 border border-white/5 px-3 py-2">Email: {mockLoginEmail}</div>
                                            <div className="rounded-lg bg-black/30 border border-white/5 px-3 py-2">Password: {mockLoginPassword}</div>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4">
                                    <div className="text-sm text-white font-semibold">Security check</div>
                                    <div className="text-sm text-white/50 mt-1">
                                        After you click Login, we send a one-time code to your email. Enter it to verify and continue.
                                    </div>
                                </div>
                            </form>
                        )}

                        {step === "otp" && (
                            <form onSubmit={onVerifyOtp} className="mt-6 space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm text-white/70 font-medium">OTP</label>
                                    <div className="relative group">
                                        <IconBadge icon={<KeyRound className="text-white/60" size={18} />} />
                                        <input
                                            value={otp}
                                            onChange={(e) => onTypeOtp(e.target.value)}
                                            className={inputBase + " pl-14 text-center tracking-[0.35em] font-semibold group-focus-within:border-white/15"}
                                            placeholder="••••••"
                                            inputMode="numeric"
                                        />
                                    </div>
                                    <div className="text-xs text-white/40">
                                        {isMockOtpFlow
                                            ? `Mock OTP: ${mockOtp}`
                                            : "Enter the OTP from your email inbox."}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!canVerifyOtp}
                                    className={
                                        "w-full h-11 rounded-xl text-base transition-all flex items-center justify-center gap-2 " +
                                        (canVerifyOtp
                                            ? "bg-white/90 text-black hover:bg-white/60"
                                            : "bg-white/20 text-white/50 cursor-not-allowed")
                                    }
                                >
                                    {isSending && <Loader2 className="animate-spin" size={18} />}
                                    {isSending ? "Verifying..." : "Verify OTP"}
                                </button>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={resendOtp}
                                        className="h-11 rounded-xl text-base transition-all bg-white/5 hover:bg-white/10 text-white"
                                        disabled={isSending}
                                    >
                                        Resend OTP
                                    </button>
                                    <button
                                        type="button"
                                        onClick={changeLogin}
                                        className="h-11 rounded-xl text-base transition-all bg-white/5 hover:bg-white/10 text-white"
                                        disabled={isSending}
                                    >
                                        Change Login
                                    </button>
                                </div>
                            </form>
                        )}

                        {step === "done" && (
                            <div className="mt-6 space-y-4">
                                <div className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4">
                                    <div className="text-white font-semibold">Access Granted</div>
                                    <div className="text-sm text-white/60 mt-1">Mock verification completed. Wire this to real navigation later.</div>
                                </div>

                                <button
                                    type="button"
                                    className="w-full h-11 rounded-xl text-base transition-all bg-white/90 text-black hover:bg-white/60"
                                    onClick={backToLogin}
                                >
                                    Back to Login
                                </button>
                            </div>
                        )}

                        {/* <div className="mt-6 text-xs text-white/40">
                            UI-only mock. Replace the mocked delays and OTP check with your real OTP email endpoint.
                        </div> */}
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                                <div className="text-sm text-white font-semibold">Tip</div>
                                <div className="text-sm text-white/50 mt-1">Use your company email as login for faster verification.</div>
                            </div>
                            <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                                <div className="text-sm text-white font-semibold">Support</div>
                                <div className="text-sm text-white/50 mt-1">Can’t access OTP? Contact admin to reset access.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}