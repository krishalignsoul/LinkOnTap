"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import Button from "@/components/common/Button/Button";
import { MaterialCard } from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { materialSelection } from "@/content/LandingPanel/NfcCard/materialSelection";

const { products } = materialSelection;
type Product = (typeof products)[number];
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

function parseCart(value: string | null) {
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

function price(pence: number | null, quantity = 1) {
  return pence === null ? materialSelection.pricePlaceholder : `£${(pence * quantity / 100).toFixed(2)}`;
}

export default function MaterialSelection() {
  const saved = useSyncExternalStore(subscribeCart, readCart, () => null);
  const [fallback, setFallback] = useState<Cart | null>(null);
  const cart = fallback ?? parseCart(saved);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = products.reduce((sum, item) => sum + (cart[item.id] ?? 0), 0);
  const subtotal = products.some(item => cart[item.id] && item.price === null)
    ? null
    : products.reduce((sum, item) => sum + (item.price ?? 0) * (cart[item.id] ?? 0), 0);

  function update(id: Product["id"], change: number) {
    const next = { ...cart, [id]: Math.max(0, (cart[id] ?? 0) + change) };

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
    <section id="materials" aria-labelledby="materials-heading" className="bg-paper py-[clamp(56px,7vw,112px)]">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 id="materials-heading">{materialSelection.heading}</h2>
          <Button variant="secondary" size="sm" className="w-auto px-5" leftIcon={<ShoppingBag size={17} />} onClick={() => dialog.current?.showModal()}>
            {materialSelection.cart} ({count})
          </Button>
        </div>
        <div className="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map(product => (
            <MaterialCard
              key={product.id}
              product={product}
              badge={product.id === "platinum" ? materialSelection.popular : materialSelection.badge}
              popular={product.id === "platinum"}
              action={materialSelection.add}
              priceLabel={price(product.price)}
              onAdd={() => {
                update(product.id, 1);
                dialog.current?.showModal();
              }}
            />
          ))}
        </div>
        <dialog ref={dialog} aria-labelledby="cart-heading" className="m-auto w-[min(92%,440px)] rounded-3xl bg-white p-6 text-navy backdrop:bg-ink/50">
          <div className="flex items-center justify-between">
            <h3 id="cart-heading" className="text-2xl">{materialSelection.cart} ({count})</h3>
            <button type="button" aria-label="Close cart" className="p-2" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          {!count && <p className="mt-5 text-base">{materialSelection.empty}</p>}
          {products.map(({ id, name, price: amount }) => {
            const quantity = cart[id] ?? 0;
            if (!quantity) return null;
            return (
              <div key={id} className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 py-4">
                <strong>{name}</strong>
                <div className="flex items-center gap-1 rounded-full bg-ivory">
                  <button type="button" aria-label={`Remove one ${name}`} className="p-3" onClick={() => update(id, -1)}><Minus size={14} /></button>
                  {quantity}
                  <button type="button" aria-label={`Add one ${name}`} className="p-3" onClick={() => update(id, 1)}><Plus size={14} /></button>
                </div>
                <span>{price(amount, quantity)}</span>
              </div>
            );
          })}
          {count > 0 && <div className="mt-5 flex justify-between font-bold">{materialSelection.subtotal}<span>{price(subtotal)}</span></div>}
        </dialog>
      </Container>
    </section>
  );
}
