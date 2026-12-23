import Image from "next/image";
import Container from "@/components/Container/Container";
import { ASSETS } from "@/constants/assets";
import { demo } from "@/content/LandingPanel/Home/hero";
import { gallery } from "@/content/LandingPanel/Home/screenGallery";
import { StoreBadge } from "./DownloadBanner";

function Profile() {
  return (
    <div className="mt-[7cqw] grid justify-items-center gap-[2cqw] text-center">
      <span
        aria-hidden
        className="grid h-[26cqw] w-[26cqw] place-items-center rounded-full bg-navy text-preview-avatar font-bold text-white"
      >
        MP
      </span>
      <strong className="text-preview-name tracking-[-0.04em]">{demo.name}</strong>
      <small className="text-preview-role">{demo.role} · {demo.company}</small>
    </div>
  );
}

const phoneFrameClass =
  "absolute aspect-[1/1.89] w-[clamp(150px,14vw,260px)] rounded-[14%/7.4%] border-[5px] border-ink bg-ivory text-navy shadow-[0_16px_30px_-14px_color-mix(in_srgb,var(--color-navy)_35%,transparent)] [container-type:inline-size] before:mx-auto before:mt-[5cqw] before:mb-[9cqw] before:block before:h-[5cqw] before:w-[28cqw] before:rounded-[20px] before:bg-ink before:content-[''] max-[900px]:w-[18vw] max-[640px]:w-[130px] max-[640px]:border-[3px]";

function Scanner() {
  return (
    <>
      <strong className="block text-center text-preview-heading">Card Scanner</strong>
      <div className="relative mx-[5cqw] my-[6cqw] grid h-[68cqw] place-items-center gap-[3cqw] rounded-[6cqw] bg-navy p-[6cqw] text-preview-body after:absolute after:inset-x-[3%] after:h-[2px] after:bg-sky after:shadow-[0_0_8px_var(--color-sky)] after:content-['']">
        <div className="grid w-[95%] -rotate-6 gap-[1cqw] rounded-[3cqw] bg-white p-[5cqw] text-preview-detail">
          <strong className="mb-[6cqw] text-preview-company">{demo.company}</strong>
          <span>{demo.name}</span>
          <span>{demo.email}</span>
        </div>
      </div>
      <div className="mx-[5cqw] my-[6cqw] grid gap-[3cqw] rounded-[6cqw] bg-white p-[6cqw] text-preview-body [&_span]:text-ink">
        <strong className="text-preview-label">✓ Details captured</strong>
        <span>{demo.name}</span>
        <span>{demo.role}</span>
        <span>{demo.email}</span>
      </div>
    </>
  );
}

function Notes() {
  return (
    <>
      <strong className="block text-center text-preview-heading">Contact details</strong>
      <Profile />
      <div className="mx-[5cqw] my-[6cqw] grid gap-[3cqw] rounded-[6cqw] bg-white p-[6cqw] text-preview-body [&_span]:text-ink">
        <strong className="text-preview-label">
          Labels <span className="float-right text-navy" aria-label="Bookmarked">★</span>
        </strong>
        <div className="mb-[3cqw] flex gap-[2cqw]">
          {gallery.labels.map(label => (
            <span
              key={label}
              className="rounded-full bg-paper px-[4cqw] py-[2.4cqw] text-center text-preview-action font-semibold first:bg-[color-mix(in_srgb,var(--color-sky)_30%,var(--color-white))]"
            >
              {label}
            </span>
          ))}
        </div>
        <strong className="text-preview-label">Meeting notes</strong>
        <span>{gallery.notes}</span>
      </div>
    </>
  );
}

export default function ScreenGallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-navy"
    >
      <Image
        src={ASSETS.images.screenGallery}
        alt=""
        fill
        aria-hidden
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <Container className="relative z-10 grid min-h-[clamp(320px,28vw,520px)] place-items-center overflow-hidden py-[52px] text-center max-[640px]:min-h-[300px]">
        <div
          className={`${phoneFrameClass} top-[42%] left-[2%] -rotate-7 max-[900px]:left-[2%] max-[640px]:top-[66%] max-[640px]:left-[-85px]`}
          aria-hidden
        >
          <Scanner />
        </div>
        <div className="w-[min(56%,850px)] max-[640px]:w-[72%]">
          <h2
            id="gallery-heading"
            className="text-title text-paper text-balance"
          >
            {gallery.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-paper text-balance text-description">
            {gallery.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-left max-[560px]:gap-[7px]">
            <StoreBadge platform="ios" />
            <StoreBadge platform="android" />
          </div>
        </div>
        <div
          className={`${phoneFrameClass} right-[2%] bottom-[40%] rotate-7 max-[900px]:right-[2%] max-[640px]:right-[-85px] max-[640px]:bottom-[66%]`}
          aria-hidden
        >
          <Notes />
        </div>
      </Container>
    </section>
  );
}
