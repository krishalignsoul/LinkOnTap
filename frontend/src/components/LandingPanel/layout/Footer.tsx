"use client";

import { footer } from "@/constants/LandingPanel/footer";
import DownloadBanner from "../Home/DownloadBanner";
import { useSiteOrigin } from "../Home/OfficialCard";
import Brand from "./Brand";

const sharing = [
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url=", "M3 3h4v4H3zM3 9h4v12H3zM10 9h4v1.7C16 7 22 8 22 14v7h-4v-6c0-4-4-4-4 0v6h-4z"],
  ["X", "https://twitter.com/intent/tweet?url=", "M2 2h6.5l5.4 7.4L20 2h2l-7.1 8.7L23 22h-6.5l-5.9-8L4 22H2l7.6-9.4ZM5 3.6l12.3 16.8H20L7.7 3.6Z"],
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u=", "M14 22v-9h3l.5-3.6H14V7c0-1 .3-1.8 1.8-1.8H18V2a25 25 0 0 0-3-.2c-3 0-5 1.9-5 5.2v2.4H7V13h3v9Z"],
] as const;

export default function Footer() {
  const origin = useSiteOrigin();
  return (
    <footer className="site-footer">
      <DownloadBanner />
      <div className="footer-columns">
        <div id="about">
          <Brand />
          <p>{footer.tagline}</p>
          <div className="footer-social">
            {sharing.map(([network, url, path]) => (
              <a key={network} href={url + encodeURIComponent(origin)} target="_blank" rel="noopener noreferrer"
                aria-label={`Share LinkOnTap on ${network}`}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden>
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        {footer.groups.map(group => (
          <div key={group.heading}>
            <h3>{group.heading}</h3>
            <ul>
              {group.links.map(([label, url]) => (
                <li key={label}>
                  {url ? <a href={url}>{label}</a> : <span>{label} <small>Coming soon</small></span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">{footer.copyright}</div>
    </footer>
  );
}
