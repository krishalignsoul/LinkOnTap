"use client";

import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/Button/Button";
import { contact, contactDownload } from "@/content/LandingPanel/Home/liveDemo";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function useSiteOrigin() {
  const origin = useSyncExternalStore(subscribe, browserOrigin, serverOrigin);
  return contact.website || origin;
}

export default function OfficialCard() {
  const website = useSiteOrigin();

  return (
    <article className="overflow-hidden rounded-[2rem] bg-white text-center text-ink">
      <div className="relative h-24 overflow-hidden bg-navy" aria-hidden>
        <div className="absolute -top-40 -left-16 size-56 rounded-full bg-sky/40" />
        <div className="absolute -right-20 -bottom-32 size-60 rounded-full border-[28px] border-sky/50" />
      </div>
      <svg
        className="relative mx-auto -mt-10 size-20 rounded-full border-4 border-white bg-ivory p-4 text-navy"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M13 16l-6 6a6 6 0 0 0 9 9l6-6M23 20l6-6a6 6 0 0 0-9-9l-6 6M13 23l10-10"/>
      </svg>
      <div className="px-4 pt-2 pb-6">
        <h3 className="text-h2 tracking-tight text-navy">{contact.name}</h3>
        <div className="mt-1 text-caption font-semibold tracking-widest uppercase">{contact.role}</div>
        <div className="mx-auto mt-3 max-w-52 text-body text-balance">{contact.tagline}</div>
        <div className="my-5 divide-y divide-paper border-y border-paper text-caption font-medium text-navy [overflow-wrap:anywhere]">
          <div className="py-3">
            {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "support@example.com (sample)"}
          </div>
          <a href={website || "/"} className="block py-3 hover:underline">
            {website ? new URL(website).host : "LinkOnTap"}
          </a>
        </div>
        <ButtonLink variant="primary" fullWidth {...contactDownload(website)}>
          {contact.save}
        </ButtonLink>
      </div>
    </article>
  );
}
