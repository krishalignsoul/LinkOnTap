"use client";

import { useState, useSyncExternalStore } from "react";
import { MaterialCard } from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";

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
        <h2 id="materials-heading" className="mb-8">{content.heading}</h2>
        <div className="grid grid-cols-2 gap-3 sm:items-start sm:gap-5 xl:grid-cols-4">
          {products.map(product => (
            <MaterialCard
              key={product.id}
              product={product}
              badge={product.id === "platinum" ? content.popular : undefined}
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
