"use client";

import { motion } from "framer-motion";
import { ArrowUp, Check, CircleMinus, Wifi } from "lucide-react";
import Container from "@/components/common/Container/Container";
import { nfcComparison } from "@/content/LandingPanel/NfcCard/comparison";

export default function Comparison() {
  return (
    <section aria-labelledby="nfc-comparison-heading" className="bg-white py-[clamp(56px,7vw,112px)]">
      <Container size="lg">
        <h2 id="nfc-comparison-heading" className="text-center text-balance">{nfcComparison.heading}</h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-center text-balance text-ink/75">{nfcComparison.description}</p>
        <div className="mt-[clamp(32px,4vw,60px)] overflow-hidden rounded-[clamp(18px,2vw,32px)] border border-navy/15">
          <table aria-labelledby="nfc-comparison-heading" className="w-full table-fixed text-left text-sm sm:text-base lg:text-lg">
            <thead>
              <tr>
                <th scope="col" className="bg-ivory px-3 py-5 text-ink/75 sm:px-7">{nfcComparison.paper}</th>
                <th scope="col" className="bg-navy px-3 py-5 text-white sm:px-7">
                  <span className="flex items-center gap-3">
                    <Wifi aria-hidden className="hidden size-5 shrink-0 rotate-90 sm:block" />
                    {nfcComparison.nfc}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {nfcComparison.rows.map(({ paper, nfc }, index) => (
                <motion.tr
                  key={paper}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                  className="border-t border-navy/10 motion-reduce:transform-none! motion-reduce:opacity-100!"
                >
                  <td className="px-3 py-5 text-ink/75 sm:px-7">
                    <span className="flex gap-3">
                      <CircleMinus aria-hidden className="mt-0.5 hidden size-5 shrink-0 text-navy/50 sm:block" />
                      {paper}
                    </span>
                  </td>
                  <td className="border-l border-navy/10 bg-sky/10 px-3 py-5 font-semibold text-navy sm:px-7">
                    <span className="flex gap-3">
                      <Check aria-hidden className="mt-0.5 hidden size-5 shrink-0 rounded-full bg-navy p-1 text-white sm:block" strokeWidth={3} />
                      {nfc}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end border-t border-navy/10 bg-ivory px-4 py-4 sm:px-7">
            <a href={nfcComparison.href} className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:underline">
              {nfcComparison.action}
              <ArrowUp aria-hidden size={16} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
