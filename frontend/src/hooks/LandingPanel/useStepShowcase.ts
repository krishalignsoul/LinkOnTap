import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const query = "(min-height: 600px) and (prefers-reduced-motion: no-preference) and ((max-width: 1023px) or (min-height: 660px))";
const matches = () => window.matchMedia(query).matches;
function subscribe(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function scrollRange(section: HTMLElement) {
  const { top, height } = section.getBoundingClientRect();
  return { top, length: Math.max(1, height - window.innerHeight) };
}

function stepPosition(section: HTMLElement, count: number) {
  const { top, length } = scrollRange(section);
  return Math.min(1, Math.max(0, -top / length)) * (count - 1);
}

export function useStepShowcase(count: number) {
  const animated = useSyncExternalStore(subscribe, matches, () => false);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    const deck = stage.current;
    if (!animated || !root || !deck) return;

    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-preview]"));
    const shades = cards.map(card => card.querySelector<HTMLElement>("[data-shade]")!);
    let target = Math.round(stepPosition(root, count));
    let lead = target;
    let follow = target;
    let position = target;
    let selected = -1;
    let frame = 0;
    let previous = 0;
    let measure = false;

    function draw() {
      cards.forEach((card, index) => {
        const distance = index - position;
        const hidden = Math.abs(distance) > 1.45;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        // Rotate the entire deck around a shared axis behind the screen.
        card.style.transform = `rotateX(${(-62 * distance).toFixed(2)}deg)`;
        shades[index].style.opacity = Math.min(.78, Math.abs(distance) * .52).toFixed(3);
      });
      if (selected !== Math.round(position)) {
        selected = Math.round(position);
        setActive(selected);
      }
    }

    const tick = (now: number) => {
      frame = 0;
      if (measure) {
        measure = false;
        const progress = stepPosition(root, count);
        // Cross the midpoint decisively before changing direction. A pause
        // or small trackpad fluctuation must not roll the card back.
        if (Math.abs(progress - target) > .54) target = Math.round(progress);
      }

      if (position === target && lead === target && follow === target) return;

      // Three successive low-pass filters ease both ends of the turn.
      // Keep their state on reversals so rapid input preserves momentum.
      const elapsed = Math.max(0, Math.min(50, now - previous));
      previous = now;
      const blend = 1 - Math.exp(-elapsed / 105);
      lead += (target - lead) * blend;
      follow += (lead - follow) * blend;
      position += (follow - position) * blend;

      const remaining = Math.max(
        Math.abs(lead - target),
        Math.abs(follow - target),
        Math.abs(position - target),
      );
      if (remaining < .0008) {
        lead = follow = position = target;
      } else {
        frame = requestAnimationFrame(tick);
      }
      draw();
    };

    const update = () => {
      measure = true;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    draw();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [animated, count]);

  function select(index: number) {
    const root = section.current;
    if (!root) return;
    const { top, length } = scrollRange(root);
    window.scrollTo({ top: window.scrollY + top + length * index / (count - 1), behavior: "smooth" });
  }

  return { animated, section, stage, active, select };
}
