import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/Button/Button";
import { MaterialFace } from "@/components/Card/Card";
import Container from "@/components/Container/Container";

interface MaterialPreviewProps {
  content: {
    heading: string;
    description: string;
    action: string;
    href: string;
    products: readonly (ComponentProps<typeof MaterialFace>["product"] & { name: string })[];
  };
}

export default function MaterialPreview({ content }: MaterialPreviewProps) {
  return (
    <section className="bg-sky/10 pt-[clamp(20px,3vw,40px)] pb-[clamp(56px,7vw,112px)]">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-title text-balance">{content.heading}</h2>
          <p className="my-6 max-w-[54ch]">{content.description}</p>
          <ButtonLink href={content.href}>{content.action}</ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-5 sm:gap-8">
          {content.products.map(product => (
            <li key={product.id} className="text-center [container-type:inline-size]">
              <MaterialFace product={product} />
              <span className="mt-3 block text-body font-semibold text-navy">{product.name}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
