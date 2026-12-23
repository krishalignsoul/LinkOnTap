"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import Container from "@/components/Container/Container";
import { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import { cardPreviewUrl, contact, contactDownload, liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import { demo } from "@/content/LandingPanel/Home/hero";
import { useStepShowcase } from "@/hooks/LandingPanel/useStepShowcase";
import DownloadButton from "@/app/LandingPanel/layout/DownloadButton";
import { useSiteOrigin } from "./OfficialCard";

const { steps, title, action } = howItWorks;

function Scanner() {
  const [personal, setPersonal] = useState(false);
  return (
    <>
      <div className="how-field">Card details captured <span>✓</span></div>
      <div className="how-canvas">
        <div className="how-card">
          <strong>{demo.name}</strong>
          <span>{personal ? "Personal" : demo.role + " · " + demo.company}</span>
          <span>{demo.email}</span>
        </div>
      </div>
      <div className="how-chips">
        <button aria-pressed={!personal} onClick={() => setPersonal(false)}>Business</button>
        <button aria-pressed={personal} onClick={() => setPersonal(true)}>Personal</button>
      </div>
    </>
  );
}

function Share() {
  const origin = useSiteOrigin();
  const url = cardPreviewUrl(origin);
  const [status, setStatus] = useState("Copy link");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Copied");
    } catch {
      setStatus("Select the link above to copy");
    }
  }

  return (
    <>
      <a href={url} target="_blank" rel="noopener noreferrer" className="how-field">
        <b className="truncate font-medium">{url}</b><span>↗</span>
      </a>
      <div className="how-canvas">
        {(origin || liveDemo.cardUrl) && <QRCodeSVG value={url} size={180} marginSize={4}
          title={contact.name} fgColor="var(--color-ink)" bgColor="var(--color-white)" />}
      </div>
      <div className="how-chips">
        <button onClick={copy} aria-live="polite">{status}</button>
      </div>
    </>
  );
}

function Save() {
  const origin = useSiteOrigin();
  return (
    <>
      <div className="how-field">{contact.name}<span>✓</span></div>
      <div className="how-canvas">
        <div className="grid justify-items-center gap-2 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-navy text-h1 font-bold text-white">LT</span>
          <strong className="text-h2">{contact.name}</strong>
          <span>{contact.role}</span>
          <span>{contact.website || origin}</span>
        </div>
      </div>
      <div className="how-chips"><a {...contactDownload(origin)}>{contact.save}</a></div>
    </>
  );
}

const previews = [Scanner, Share, Save];

function Preview({ index, inactive = false }: { index: number; inactive?: boolean }) {
  const Content = previews[index];
  return (
    <div data-preview className="how-window" inert={inactive}>
      <div className="how-toolbar"><i /><i /><i />{steps[index].window}</div>
      <Content />
      <span data-shade aria-hidden className="how-shade" />
    </div>
  );
}

export default function HowItWorks() {
  const { animated, section, stage, active, select } = useStepShowcase(steps.length);
  return (
    <section ref={section} id="how-it-works" aria-labelledby="how-title"
      className={animated ? "how-animated" : "how-static"}>
      <Container className="how-inner">
        <div className="how-copy">
          <h2 id="how-title">{title}</h2>
          {animated && (
            <div className="how-captions" aria-live="polite">
              {steps.map((step, index) => (
                <div key={step.title} aria-hidden={active !== index}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          )}
          <ol className="how-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                {animated ? (
                  <button aria-current={index === active ? "step" : undefined} onClick={() => select(index)}>
                    <span className="how-label"><small>{index + 1}</small>{step.title}</span>
                    <span className="how-description" aria-hidden={index !== active}>
                      <span>{step.description}</span>
                    </span>
                  </button>
                ) : (
                  <>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <Preview index={index} />
                  </>
                )}
              </li>
            ))}
          </ol>
          <DownloadButton label={action} variant="outlined" className="how-cta" />
        </div>
        {animated && (
          <div ref={stage} className="how-stage">
            {steps.map((step, index) => <Preview key={step.title} index={index} inactive={index !== active} />)}
          </div>
        )}
      </Container>
    </section>
  );
}
