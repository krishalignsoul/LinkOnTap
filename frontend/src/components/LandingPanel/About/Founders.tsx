import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container/Container";
import { ROUTES } from "@/constants/routes";
import { aboutFounders } from "@/content/LandingPanel/About/founders";

export default function Founders() {
  const { headline, label, description, sampleNotice, members, contactPrompt, contactLabel } =
    aboutFounders;

  return (
    <section
      className="bg-white py-[clamp(56px,6vw,112px)] text-navy [&_:focus-visible]:outline-navy"
      aria-labelledby="founders-heading"
    >
      <Container>
        <h2
          id="founders-heading"
          className="text-[clamp(38px,5vw,96px)] text-inherit text-balance"
        >
          {headline}
        </h2>
        <div className="mt-[clamp(40px,6vw,100px)] grid grid-cols-[1fr_2fr] grid-rows-[1fr_auto] gap-x-[clamp(32px,4vw,88px)] gap-y-9 max-[959px]:grid-cols-1 max-[959px]:grid-rows-none max-[959px]:gap-7">
          <div>
            <h3 className="text-[length:var(--font-size-title-card)]">{label}</h3>
            <p className="mt-4 max-w-[32ch] text-[max(16px,var(--font-size-desc-section))] leading-[1.6] text-ink max-[959px]:max-w-[54ch]">
              {description}
            </p>
            {sampleNotice && (
              <small className="mt-5 block text-[color-mix(in_srgb,var(--color-sky)_55%,navy)]">
                {sampleNotice}
              </small>
            )}
          </div>
          <div className="col-start-2 row-[1/3] grid grid-cols-2 items-start gap-[clamp(18px,2vw,36px)] max-[959px]:col-auto max-[959px]:row-auto max-[639px]:grid-cols-1">
            {members.map(({ name, role, image, bio }) => (
              <article
                key={name}
                className="rounded-[24px] border border-navy/16 bg-[color-mix(in_srgb,var(--color-white)_7%,var(--color-navy))] p-[9px] text-white [--inset:clamp(14px,1.2vw,22px)]"
              >
                <Image
                  className="aspect-[4/3] w-full rounded-[15px] object-cover object-top"
                  src={image}
                  width={960}
                  height={720}
                  sizes="(max-width: 639px) 92vw, (max-width: 959px) 45vw, 29vw"
                  alt=""
                />
                <div className="px-[var(--inset)] pt-6 pb-7">
                  <h3 className="text-[clamp(22px,2vw,36px)] leading-[1.15] tracking-[-0.04em] text-white">
                    {name}
                  </h3>
                  <p className="mt-[6px] text-[clamp(15px,1.1vw,19px)] leading-[1.55] text-paper/85">
                    {role}
                  </p>
                </div>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-[24px] pl-[var(--inset)] text-[length:var(--font-size-button-md)] font-semibold [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="group-hover:underline group-hover:underline-offset-4 group-open:hidden">
                        View profile
                      </span>
                      <span className="hidden group-hover:underline group-hover:underline-offset-4 group-open:inline">
                        Hide profile
                      </span>
                      <span className="sr-only"> for {name}</span>
                    </span>
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className="size-[46px] rounded-full bg-white p-[13px] text-navy group-open:-rotate-90 motion-safe:transition-transform motion-safe:duration-[220ms] motion-safe:ease-in-out"
                    />
                  </summary>
                  <p className="px-[var(--inset)] py-4 text-[clamp(15px,1.1vw,19px)] leading-[1.55] text-paper">
                    {bio}
                  </p>
                </details>
              </article>
            ))}
          </div>
          <p className="text-[clamp(15px,1.1vw,19px)] leading-[1.55] text-ink">
            {contactPrompt}{" "}
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center gap-[6px] align-bottom font-bold whitespace-nowrap text-navy hover:underline hover:underline-offset-4"
            >
              {contactLabel} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
