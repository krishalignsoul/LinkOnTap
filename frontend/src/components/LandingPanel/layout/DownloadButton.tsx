"use client";

import { useId, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import Button, { type ButtonSize, type ButtonVariant } from "@/components/common/Button/Button";
import { stores } from "@/constants/LandingPanel";

interface DownloadButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export default function DownloadButton({
  label,
  variant = "primary",
  size = "lg",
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
      <dialog ref={dialog} aria-labelledby={title}>
        <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        <h2 id={title}>Download LinkOnTap</h2>
        {stores.ios || stores.android ? (
          <div className="stores">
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
