import Image from "next/image";

export default function CardIllustration() {
  return (
    <Image
      src="/LandingPanel/images/hero-scanner-illustration.svg"
      alt="A scanned paper business card alongside a phone displaying a digital card"
      width={573}
      height={748}
      preload
      className="art"
    />
  );
}
