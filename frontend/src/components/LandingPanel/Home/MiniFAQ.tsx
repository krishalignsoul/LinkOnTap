"use client";

import { useEffect, useRef, useState } from "react";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { miniFAQ } from "@/constants/LandingPanel/Home/miniFAQ";

export default function MiniFAQ() {
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(miniFAQ.questions[0].id);

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("faq-visible");
        observer.unobserve(entry.target);
      }
    });
    root.querySelectorAll(".faq-heading, .faq-item").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="support" className="faq" aria-labelledby="faq-title">
      <Container className="faq-inner">
        <div className="faq-heading">
          <h2 id="faq-title">{miniFAQ.heading}</h2>
          <p>
            {miniFAQ.prompt}{" "}
            <a href={miniFAQ.supportUrl}>{miniFAQ.link} <span aria-hidden>→</span></a>
          </p>
        </div>
        <ul className="faq-list">
          {miniFAQ.questions.map(({ id, question, answer }) => {
            const expanded = open === id;
            return (
              <Card as="li" key={id} variant="ivory" size="none" width="full" radius="md" className="faq-item">
                <h3>
                  <button type="button" aria-expanded={expanded} aria-controls={`faq-${id}`}
                    onClick={() => setOpen(expanded ? null : id)}>
                    {question}
                    <span className="faq-icon" aria-hidden />
                  </button>
                </h3>
                <div id={`faq-${id}`} className="faq-answer" aria-hidden={!expanded}>
                  <div><p>{answer}</p></div>
                </div>
              </Card>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
