"use client";

import { useId, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X } from "lucide-react";
import Button from "@/components/common/Button/Button";
import { StoreBadge } from "@/components/LandingPanel/Home/DownloadBanner";
import { useSiteOrigin } from "@/components/LandingPanel/Home/OfficialCard";
import { LANDING_ROUTES } from "@/constants/routes";
import { stores } from "@/content/LandingPanel";
import { download } from "@/content/LandingPanel/footer";

interface DownloadAppProps {
  label: string;
  variant?: "primary" | "outlined" | "underline";
}

export default function DownloadApp({ label, variant = "primary" }: DownloadAppProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const origin = useSiteOrigin();

  function openDownload() {
    const platform = navigator.userAgent;
    const url = /Android/i.test(platform) ? stores.android : /iPhone|iPad|iPod/i.test(platform) ? stores.ios : null;
    if (url) {
      window.location.assign(url);
      return;
    }
    dialog.current?.showModal();
  }

  return (
    <>
      <Button variant={variant} className={variant === "underline" ? "text-white focus-visible:outline-white" : "w-auto px-6"} onClick={openDownload}>
        {label}
      </Button>
      <dialog ref={dialog} aria-labelledby={title} className="m-auto w-[min(92vw,440px)] rounded-3xl bg-white p-6 text-center text-navy backdrop:bg-ink/50">
        <form method="dialog" className="flex justify-end">
          <button className="cursor-pointer rounded-full p-2 hover:bg-ivory" aria-label={download.close}><X size={20} /></button>
        </form>
        <h2 id={title} className="text-2xl">{download.title}</h2>
        <p className="my-4 text-sm">{stores.ios || stores.android ? download.description : download.pending}</p>
        {origin && <QRCodeSVG className="mx-auto mb-5 hidden sm:block" size={180} marginSize={4} value={origin + LANDING_ROUTES.home + LANDING_ROUTES.download} />}
        <div className="flex flex-wrap justify-center gap-3">
          <StoreBadge platform="ios" />
          <StoreBadge platform="android" />
        </div>
      </dialog>
    </>
  );
}
