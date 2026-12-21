"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";
import Button from "@/components/common/Button/Button";
import FloatingInput from "@/components/common/FloatingInput/FloatingInput";
import { CRM_ROUTES } from "@/constants/routes";
import { crmLoginContent } from "@/content/crm/Auth/login";

export default function CrmLoginPage() {
  const router = useRouter();
  const {
    brandName,
    badge,
    headline,
    subheadline,
    emailLabel,
    passwordLabel,
    rememberMeLabel,
    forgotPasswordLabel,
    submitLabel,
    invalidCredentialsError,
    demoCredentials,
  } = crmLoginContent;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const isMatch =
      email.trim().toLowerCase() === demoCredentials.email.toLowerCase() &&
      password === demoCredentials.password;

    if (!isMatch) {
      setError(invalidCredentialsError);
      return;
    }

    router.push(CRM_ROUTES.verifyOtp);
  };

  const handleFillDemo = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
    setError("");
  };

  return (
    <main className="flex min-h-svh items-center justify-center bg-paper px-4 py-12 text-navy">
      <div className="w-full max-w-[440px] rounded-2xl border border-navy/10 bg-white p-7 shadow-sm sm:p-9">
        {/* Brand header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <svg
              className="size-7 text-navy"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M13 16l-6 6a6 6 0 0 0 9 9l6-6M23 20l6-6a6 6 0 0 0-9-9l-6 6M13 23l10-10" />
            </svg>
            <span className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[-0.03em] text-navy">
              {brandName}
            </span>
          </div>
          {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-semibold text-navy">
            <Lock size={12} aria-hidden="true" />
            {badge}
          </span> */}
        </div>

        <div className="mt-7">
              <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight tracking-[-0.03em] text-navy sm:text-[28px]">
                {headline}
              </h1>
              <p className="mt-2 font-[family-name:var(--font-description)] text-sm leading-relaxed text-ink/75">
                {subheadline}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-9 flex flex-col gap-8">
              <FloatingInput
                id="crm-login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                label={emailLabel}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              <div className="relative">
                <FloatingInput
                  id="crm-login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  label={passwordLabel}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="[&_input]:pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-0 bottom-2.5 cursor-pointer p-1 text-ink/55 transition-colors hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2 text-ink/80">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="size-4 cursor-pointer accent-navy"
                  />
                  <span>{rememberMeLabel}</span>
                </label>
                <button
                  type="button"
                  onClick={() => setError("")}
                  className="cursor-pointer font-semibold text-navy hover:underline hover:underline-offset-4"
                >
                  {forgotPasswordLabel}
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-navy/15 bg-paper px-3.5 py-2.5 text-xs font-medium text-ink"
                >
                  {error}
                </p>
              )}

              <Button type="submit" variant="primary" fullWidth>
                {submitLabel}
              </Button>
            </form>

            {/* Demo credentials hint for UI preview
            <div className="mt-7 flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-paper/70 px-4 py-3 text-xs text-ink/80">
              <div className="space-y-0.5">
                <p className="font-semibold text-navy">{demoCredentials.label}</p>
                <p>
                  {demoCredentials.email} · {demoCredentials.password}
                </p>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="shrink-0 cursor-pointer rounded-full border border-navy/15 bg-white px-3 py-1 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Use demo
              </button>
            </div> */}
      </div>
    </main>
  );
}
