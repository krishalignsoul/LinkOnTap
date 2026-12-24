"use client";

import { useState, useSyncExternalStore, type ComponentProps } from "react";
import { ButtonLink } from "@/components/Button/Button";
import { MaterialCard, MaterialFace } from "@/components/Card/Card";
import Container from "@/components/Container/Container";

interface Product {
  id: "pvc" | "wooden" | "metal" | "platinum";
  brand: string;
  name: string;
  description: string;
  price: number | null;
}

interface MaterialSelectionProps {
  content: {
    heading: string;
    popular: string;
    pricePlaceholder: string;
    add: string;
    products: readonly Product[];
  };
}

export interface MaterialPreviewProps {
  content: {
    heading: string;
    description: string;
    action: string;
    href: string;
    products: readonly (ComponentProps<typeof MaterialFace>["product"] & { name: string })[];
  };
}

type Cart = Partial<Record<Product["id"], number>>;
const cartKey = "linkontap-nfc-cart";

function subscribeCart(sync: () => void) {
  window.addEventListener("storage", sync);
  window.addEventListener(cartKey, sync);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(cartKey, sync);
  };
}

function readCart() {
  try {
    return localStorage.getItem(cartKey);
  } catch {
    return null;
  }
}

function parseCart(value: string | null, products: readonly Product[]) {
  const quantities: Cart = {};
  try {
    const saved = JSON.parse(value ?? "{}");
    saved.pvc ??= saved.classic;
    saved.wooden ??= saved.eco;
    for (const { id } of products) {
      if (Number.isSafeInteger(saved[id]) && saved[id] > 0) quantities[id] = saved[id];
    }
  } catch {
    // Ignore invalid saved data.
  }
  return quantities;
}

function price(pence: number | null, placeholder: string) {
  return pence === null ? placeholder : `£${(pence / 100).toFixed(2)}`;
}

export function MaterialPreview({ content }: MaterialPreviewProps) {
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

export default function MaterialSelection({ content }: MaterialSelectionProps) {
  const { products } = content;
  const saved = useSyncExternalStore(subscribeCart, readCart, () => null);
  const [fallback, setFallback] = useState<Cart | null>(null);
  const cart = fallback ?? parseCart(saved, products);

  function addToCart(id: Product["id"]) {
    const next = { ...cart, [id]: (cart[id] ?? 0) + 1 };

    try {
      localStorage.setItem(cartKey, JSON.stringify(next));
      setFallback(null);
      window.dispatchEvent(new Event(cartKey));
    } catch {
      setFallback(next);
      return;
    }
  }

  return (
    <section id="materials" aria-labelledby="materials-heading" className="bg-white py-[clamp(56px,7vw,112px)]">
      <Container>
        <h2 id="materials-heading" className="text-title mb-8">{content.heading}</h2>
        <div className="grid grid-cols-2 gap-3 sm:items-start sm:gap-5 xl:grid-cols-4">
          {products.map(product => (
            <MaterialCard
              key={product.id}
              product={product}
              action={content.add}
              priceLabel={price(product.price, content.pricePlaceholder)}
              onAdd={() => addToCart(product.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
