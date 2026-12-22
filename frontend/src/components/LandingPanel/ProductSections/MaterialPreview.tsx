import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/common/Button/Button";
import { MaterialFace } from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";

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
    <section className="bg-sky/10 py-[clamp(56px,7vw,112px)]">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-balance">{content.heading}</h2>
          <p className="my-6 max-w-[54ch]">{content.description}</p>
          <ButtonLink href={content.href}>{content.action}</ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-5 sm:gap-8">
          {content.products.map(product => (
            <li key={product.id} className="text-center [container-type:inline-size]">
              <MaterialFace product={product} />
              <span className="mt-3 block text-sm font-semibold text-navy">{product.name}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
