"use client";

import { useId, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import Button, { type ButtonSize, type ButtonVariant } from "@/components/common/Button/Button";
import { stores } from "@/content/LandingPanel";

interface DownloadButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export default function DownloadButton({
  label,
  variant = "primary",
  size,
  className,
}: DownloadButtonProps) {
  const title = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  function download() {
    const ios = /iPhone|iPod|iPad/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const url = ios ? stores.ios : /Android/i.test(navigator.userAgent) && stores.android;
    if (url) window.location.assign(url);
    else dialog.current?.showModal();
  }

  return (
    <>
      <Button variant={variant} size={size} className={className} onClick={download}>
        {label}
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        className="m-auto w-[min(460px,94vw)] rounded-[26px] bg-white px-[28px] pt-[50px] pb-[38px] text-center text-inherit backdrop:bg-ink/55"
      >
        <button
          className="absolute top-1 right-4 cursor-pointer text-[30px]"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h2
          id={title}
          className="mb-[18px] text-[length:var(--font-size-title-modal,30px)] text-navy"
        >
          Download LinkOnTap
        </h2>
        {stores.ios || stores.android ? (
          <div className="flex flex-wrap items-center justify-center gap-[18px] font-bold [&_a:hover]:underline [&_a:hover]:underline-offset-[5px]">
            {Object.entries(stores).map(([key, url]) => url && (
              <a href={url} key={key}>
                <QRCodeSVG fgColor="var(--color-ink)" bgColor="var(--color-white)" value={url} size={152} marginSize={4}/>
                {key === "ios" ? "App Store" : "Google Play"}
              </a>
            ))}
          </div>
        ) : <p>App downloads are coming soon.</p>}
      </dialog>
    </>
  );
}
