"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Wifi, X } from "lucide-react";
import Button from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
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

const finishes = {
  pvc: "bg-[radial-gradient(ellipse_at_top_right,var(--color-sky),transparent_58%),linear-gradient(145deg,var(--color-navy),#102743)] text-white tracking-[-0.07em]",
  wooden: "bg-[repeating-linear-gradient(176deg,#7843190a_0_1px,transparent_2px_5px),linear-gradient(110deg,#d9ae77,#f2d9b1_55%,#dbb480)] font-serif text-[#704720] tracking-[-0.05em]",
  metal: "bg-[linear-gradient(120deg,#151c22,#535d66_45%,#252d33_90%)] text-white tracking-[0.08em]",
  platinum: "bg-[repeating-linear-gradient(0deg,#fff3_0_1px,transparent_1px_3px),linear-gradient(115deg,#92979f,#f8f8f8_42%,#a2a7ae_78%,#dedfe1)] text-navy tracking-[0.12em]",
};

function price(pence: number | null, quantity = 1) {
  return pence === null ? materialSelection.pricePlaceholder : `£${(pence * quantity / 100).toFixed(2)}`;
}

function MaterialCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const open = expanded || hovered;

  return (
    <Card
      as="article"
      variant="ivory"
      size="none"
      radius="md"
      className="relative overflow-hidden border-navy/10 p-2.5 transition-colors hover:border-paper focus-within:border-sky"
      onPointerEnter={event => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setExpanded(false);
          setHovered(false);
        }
      }}
    >
      <button
        type="button"
        className="block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-navy"
        aria-expanded={open}
        aria-controls={`material-${product.id}`}
        onClick={() => {
          setExpanded(!expanded);
          setHovered(false);
        }}
      >
        <span className="relative grid aspect-[1.25] min-h-[220px] place-items-center overflow-hidden rounded-2xl bg-linear-to-b from-sky/20 via-sky/10 to-sky/30 [container-type:inline-size]">
          <span className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold ${product.id === "platinum" ? "border-navy bg-navy text-white" : "border-navy/15 bg-white/90 text-navy"}`}>{product.id === "platinum" ? materialSelection.popular : materialSelection.badge}</span>
          <span
            aria-hidden
            className={`relative flex aspect-[1.59] w-[68%] items-center justify-center rounded-[3cqw] text-[8cqw] font-semibold shadow-[inset_0_1px_2px_#ffffff80,0_2px_2px_#0002,-20px_16px_18px_-13px_#1f3a5f52] transition-transform duration-300 motion-reduce:transition-none ${finishes[product.id]} ${open ? "-translate-y-[10%] scale-90" : ""}`}
          >
            {product.brand}
            <Wifi className="absolute top-[10%] right-[6%] size-[12%] rotate-90" />
          </span>
        </span>
        <span className="flex items-center justify-between gap-2 px-2 pt-4 pb-2 text-[clamp(17px,1.4vw,23px)] font-bold tracking-tight">
          <span>
            {product.name}
            <span className="block text-base font-semibold">{price(product.price)}</span>
          </span>
          <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] motion-reduce:transition-none ${open ? "rotate-90 bg-navy text-white" : "bg-sky/20 text-navy"}`}>
            <ArrowRight size={20} />
          </span>
        </span>
      </button>
      <div
        id={`material-${product.id}`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="px-3 pt-2 pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-sky/15 px-2 py-1 text-xs font-semibold">{product.finish}</span>
            </div>
            <p className="my-4 text-sm leading-relaxed text-ink">{product.description}</p>
            <Button fullWidth size="sm" onClick={onAdd}>{materialSelection.add}</Button>
          </div>
        </div>
      </div>
    </Card>
  );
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
    <section id="materials" aria-labelledby="materials-heading" className="bg-white py-[clamp(56px,7vw,112px)]">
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
