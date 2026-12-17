"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Brand from "./Brand";
import DownloadButton from "./DownloadButton";
import { navigation } from "@/constants/LandingPanel";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="bar">
        <Brand onClick={() => setOpen(false)} />
        <button className="toggle" ref={toggle} aria-controls="links" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          <svg width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden><path d={open ? "M4 4L20 20M20 4L4 20" : "M2 6H22M2 12H22M2 18H22"}/></svg>
        </button>
        <nav id="links" aria-label="Main" className={open ? "open" : ""}>
          {navigation.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <DownloadButton label="Download App" />
      </div>
    </header>
  );
}
