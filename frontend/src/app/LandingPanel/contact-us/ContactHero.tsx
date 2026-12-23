"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, Copy } from "lucide-react";
import Button from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import {
  FloatingInput,
  FloatingSelect,
  FloatingTextarea,
} from "@/components/Input/FloatingInput";
import { ASSETS } from "@/constants/assets";
import { contactHeroContent } from "@/content/LandingPanel/Contact/contactHero";

function SocialIcon({ name }: { name: string }) {
  if (name === "LinkedIn") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function ContactHero() {
  const {
    eyebrow,
    headline,
    displayTitleTop,
    displayTitleBottom,
    subheadline,
    details,
    socials,
    form,
  } = contactHeroContent;

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(details.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setTopic("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="flex min-h-[calc(100svh-clamp(72px,5.6vw,94px))] flex-col justify-center bg-white py-[clamp(40px,5svh,72px)] text-navy"
    >
      <Container>
        <div className="grid grid-cols-[1.05fr_0.95fr] items-stretch gap-[clamp(40px,6vw,96px)] max-[960px]:grid-cols-1 max-[960px]:gap-12">
          {/* Left Column: Photo + Bold Editorial Display Heading */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-[family-name:var(--font-body)] text-xs font-bold tracking-[0.14em] uppercase text-navy/65">
                {eyebrow}
              </p>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy/5">
                <Image
                  src={ASSETS.images.featuresMeeting}
                  alt="The LinkOnTap team collaborating around a table"
                  fill
                  priority
                  sizes="(max-width: 960px) 92vw, 46vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h1
                id="contact-hero-heading"
                className="font-[family-name:var(--font-heading)] text-[clamp(44px,6vw,92px)] font-extrabold leading-[0.94] tracking-[-0.045em] text-navy"
              >
                <span className="block sm:pl-[28%]">{displayTitleTop}</span>
                <span className="block">{displayTitleBottom}</span>
              </h1>
              <p className="mt-4 max-w-[46ch] font-[family-name:var(--font-description)] text-[length:var(--font-size-desc-lead,clamp(16px,1.2vw,18px))] leading-[1.55] text-ink/80">
                <span className="font-semibold text-navy">{headline}</span>{" "}
                {subheadline}
              </p>
            </div>
          </div>

          {/* Right Column: Minimal Underline Contact Form + Compact Details */}
          <div className="flex flex-col justify-between gap-8">
            {submitted ? (
              <div className="my-auto rounded-2xl border border-navy/12 bg-white p-8 text-center shadow-xs sm:p-10">
                <CheckCircle2
                  size={44}
                  aria-hidden="true"
                  className="mx-auto text-navy"
                />
                <h2 className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-[-0.02em] text-navy">
                  {form.confirmationTitle}
                </h2>
                <p className="mx-auto mt-2 max-w-[38ch] text-sm leading-relaxed text-ink/80 sm:text-base">
                  {form.confirmationMessage}
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleReset}
                  className="mt-7"
                >
                  {form.resetLabel}
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-9"
              >
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
                  {form.heading}
                </h2>

                <FloatingInput
                  id="contact-name"
                  name="fullName"
                  type="text"
                  required
                  label={form.nameLabel}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />

                <FloatingInput
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  label={form.emailLabel}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />

                <FloatingSelect
                  id="contact-topic"
                  name="topic"
                  required
                  label={form.topicLabel}
                  value={topic}
                  options={form.topics}
                  onChange={(event) => setTopic(event.target.value)}
                />

                <FloatingTextarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  label={form.messageLabel}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="max-w-[36ch] text-xs leading-relaxed text-ink/70">
                    {form.privacyPrefix}{" "}
                    {form.privacyUrl ? (
                      <Link
                        href={form.privacyUrl}
                        className="font-semibold text-navy underline underline-offset-4 hover:opacity-75"
                      >
                        {form.privacyLinkLabel}
                      </Link>
                    ) : form.privacyLinkLabel}
                    .
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    rightIcon={<ArrowUpRight size={16} aria-hidden="true" />}
                  >
                    {form.submitLabel}
                  </Button>
                </div>
              </form>
            )}

            {/* Compact direct contact meta row matching bottom of reference */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-navy/10 pt-5 text-xs text-ink/75">
              <div className="space-y-1">
                {details.email && (
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${details.email}`}
                      className="font-semibold text-navy hover:underline hover:underline-offset-4"
                    >
                      {details.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-navy/15 px-2.5 py-0.5 text-[11px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check size={11} aria-hidden="true" />
                          {details.copiedLabel}
                        </>
                      ) : (
                        <>
                          <Copy size={11} aria-hidden="true" />
                          {details.copyLabel}
                        </>
                      )}
                    </button>
                  </div>
                )}
                <p>{details.hours} · {details.responseTime}</p>
                <p className="text-ink/60">{details.companyInfo}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="sr-only">{details.followLabel}</span>
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-8 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
