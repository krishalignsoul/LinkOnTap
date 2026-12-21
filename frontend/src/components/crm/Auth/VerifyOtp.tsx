"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Button from "@/components/common/Button/Button";
import { CRM_ROUTES } from "@/constants/routes";
import { crmVerifyOtpContent } from "@/content/crm/Auth/verifyOtp";

export default function VerifyOtp() {
  const router = useRouter();
  const {
    brandName,
    headline,
    subheadline,
    maskedEmail,
    codeLength,
    submitLabel,
    resendPrefix,
    resendLabel,
    resendCooldownSeconds,
    resentConfirmation,
    backToLoginLabel,
    invalidOtpError,
    incompleteOtpError,
    demoOtp,
  } = crmVerifyOtpContent;

  const [digits, setDigits] = useState<string[]>(() => Array(codeLength).fill(""));
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [cooldown, setCooldown] = useState<number>(resendCooldownSeconds);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    const chars = clean.slice(0, codeLength - index).split("");
    setDigits((prev) => {
      const next = [...prev];
      chars.forEach((char, offset) => {
        next[index + offset] = char;
      });
      return next;
    });
    setError("");
    setNotice("");

    const nextIndex = Math.min(index + chars.length, codeLength - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < codeLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, codeLength);
    if (!pasted) return;

    const next = Array(codeLength).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    setError("");
    setNotice("");

    const focusIndex = Math.min(pasted.length, codeLength - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleFillDemo = () => {
    setDigits(demoOtp.code.split("").slice(0, codeLength));
    setError("");
    setNotice("");
    inputRefs.current[codeLength - 1]?.focus();
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setDigits(Array(codeLength).fill(""));
    setError("");
    setNotice(resentConfirmation);
    setCooldown(resendCooldownSeconds);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");
    const code = digits.join("");

    if (code.length < codeLength) {
      setError(incompleteOtpError);
      return;
    }

    if (code !== demoOtp.code) {
      setError(invalidOtpError);
      return;
    }

    setError("");
    router.push(CRM_ROUTES.dashboard);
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
            <ShieldCheck size={12} aria-hidden="true" />
            {badge}
          </span> */}
        </div>

        <div className="mt-7">
              <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight tracking-[-0.03em] text-navy sm:text-[28px]">
                {headline}
              </h1>
              <p className="mt-2 font-[family-name:var(--font-description)] text-sm leading-relaxed text-ink/75">
                {subheadline}{" "}
                <span className="font-semibold text-navy">{maskedEmail}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
              <div
                role="group"
                aria-label="6-digit verification code"
                className="grid grid-cols-6 gap-2.5 sm:gap-3"
              >
                {digits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={digit}
                    aria-label={`Digit ${index + 1}`}
                    onChange={(event) => handleChange(index, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                    onPaste={handlePaste}
                    className="aspect-square w-full rounded-xl border border-navy/20 bg-paper/40 text-center font-[family-name:var(--font-heading)] text-xl font-bold text-navy transition-colors focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15"
                  />
                ))}
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-navy/15 bg-paper px-3.5 py-2.5 text-xs font-medium text-ink"
                >
                  {error}
                </p>
              )}

              {notice && (
                <p
                  role="status"
                  className="rounded-lg border border-sky/40 bg-sky/10 px-3.5 py-2.5 text-xs font-medium text-navy"
                >
                  {notice}
                </p>
              )}

              <Button type="submit" variant="primary" fullWidth>
                {submitLabel}
              </Button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink/75">
                <span>{resendPrefix}</span>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={cooldown > 0}
                  className={`font-semibold transition-colors ${
                    cooldown > 0
                      ? "cursor-not-allowed text-ink/45"
                      : "cursor-pointer text-navy hover:underline hover:underline-offset-4"
                  }`}
                >
                  {cooldown > 0 ? `${resendLabel} (${cooldown}s)` : resendLabel}
                </button>
              </div>
            </form>

            {/* Demo OTP hint for UI preview
            <div className="mt-7 flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-paper/70 px-4 py-3 text-xs text-ink/80">
              <div className="space-y-0.5">
                <p className="font-semibold text-navy">{demoOtp.label}</p>
                <p className="font-mono tracking-[0.2em]">{demoOtp.code}</p>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="shrink-0 cursor-pointer rounded-full border border-navy/15 bg-white px-3 py-1 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Use code
              </button>
            </div> */}

            <div className="mt-6 text-center">
              <Link
                href={CRM_ROUTES.login}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:underline hover:underline-offset-4"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                {backToLoginLabel}
              </Link>
            </div>
      </div>
    </main>
  );
}
