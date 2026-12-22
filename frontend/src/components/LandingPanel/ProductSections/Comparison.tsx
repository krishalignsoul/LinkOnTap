"use client";

import { motion } from "framer-motion";
import { ArrowUp, Check, CircleMinus, Wifi } from "lucide-react";
import Container from "@/components/common/Container/Container";

interface ComparisonProps {
  content: {
    heading: string;
    description: string;
    before: string;
    after: string;
    rows: readonly { before: string; after: string }[];
    action: string;
    href: string;
  };
}

export default function Comparison({ content }: ComparisonProps) {
  return (
    <section aria-labelledby="comparison-heading" className="bg-white py-[clamp(56px,7vw,112px)]">
      <Container size="lg">
        <h2 id="comparison-heading" className="text-center text-balance">{content.heading}</h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-center text-balance text-ink/75">{content.description}</p>
        <div className="mt-[clamp(32px,4vw,60px)] overflow-hidden rounded-[clamp(18px,2vw,32px)] border border-navy/15">
          <table aria-labelledby="comparison-heading" className="w-full table-fixed text-left text-sm sm:text-base lg:text-lg">
            <thead>
              <tr>
                <th scope="col" className="bg-ivory px-3 py-5 text-ink/75 sm:px-7">{content.before}</th>
                <th scope="col" className="bg-navy px-3 py-5 text-white sm:px-7">
                  <span className="flex items-center gap-3">
                    <Wifi aria-hidden className="hidden size-5 shrink-0 rotate-90 sm:block" />
                    {content.after}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {content.rows.map(({ before, after }, index) => (
                <motion.tr
                  key={before}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                  className="border-t border-navy/10 motion-reduce:transform-none! motion-reduce:opacity-100!"
                >
                  <td className="px-3 py-5 text-ink/75 sm:px-7">
                    <span className="flex gap-3">
                      <CircleMinus aria-hidden className="mt-0.5 hidden size-5 shrink-0 text-navy/50 sm:block" />
                      {before}
                    </span>
                  </td>
                  <td className="border-l border-navy/10 bg-sky/10 px-3 py-5 font-semibold text-navy sm:px-7">
                    <span className="flex gap-3">
                      <Check aria-hidden className="mt-0.5 hidden size-5 shrink-0 rounded-full bg-navy p-1 text-white sm:block" strokeWidth={3} />
                      {after}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end border-t border-navy/10 bg-ivory px-4 py-4 sm:px-7">
            <a href={content.href} className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:underline">
              {content.action}
              <ArrowUp aria-hidden size={16} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
