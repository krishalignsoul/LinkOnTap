"use client";

import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/common/Button/Button";
import { contact, contactDownload } from "@/constants/LandingPanel/Home/liveDemo";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function useSiteOrigin() {
  return useSyncExternalStore(subscribe, browserOrigin, serverOrigin);
}

export default function OfficialCard() {
  const origin = useSiteOrigin();
  const website = contact.website || origin;

  return (
    <article className="official-card-surface">
      <div className="official-card-cover" aria-hidden>
        <div className="official-card-circle" />
        <div className="official-card-ring" />
      </div>
      <svg className="official-card-logo"
        viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden>
        <path d="M13 16l-6 6a6 6 0 0 0 9 9l6-6M23 20l6-6a6 6 0 0 0-9-9l-6 6M13 23l10-10"/>
      </svg>
      <div className="official-card-body">
        <h3 className="official-card-name">{contact.name}</h3>
        <div className="official-card-role">{contact.role}</div>
        <div className="official-card-tagline">{contact.tagline}</div>
        <div className="official-card-details">
          <div className="official-card-email">
            {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "support@example.com (sample)"}
          </div>
          <a href={website || "/"} className="official-card-website">
            {website ? new URL(website).host : "LinkOnTap"}
          </a>
        </div>
        <ButtonLink variant="primary" size="md" fullWidth className="official-card-save" {...contactDownload(origin)}>
          {contact.save}
        </ButtonLink>
      </div>
    </article>
  );
}
