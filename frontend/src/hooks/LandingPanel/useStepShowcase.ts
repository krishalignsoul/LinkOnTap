import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const query = "(min-height: 600px) and (prefers-reduced-motion: no-preference) and ((max-width: 1023px) or (min-height: 660px))";
const matches = () => window.matchMedia(query).matches;
function subscribe(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function useStepShowcase(count: number) {
  const animated = useSyncExternalStore(subscribe, matches, () => false);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const navigate = useRef<(index: number) => void>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    const deck = stage.current;
    if (!animated || !root || !deck) return;

    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-preview]"));
    const shades = cards.map(card => card.querySelector<HTMLElement>("[data-shade]")!);
    const inner = deck.parentElement;
    if (!inner || count < 2) return;

    const range = () => {
      const offset = parseFloat(getComputedStyle(inner).top) || 0;
      const { top, height } = root.getBoundingClientRect();
      const length = Math.max(1, height - inner.offsetHeight);
      const start = top - offset;
      return { top, start, end: start + length, length };
    };

    function currentStep() {
      const { start, length } = range();
      return Math.round(Math.min(1, Math.max(0, -start / length)) * (count - 1));
    }

    let target = currentStep();
    let position = target;
    let selected = -1;
    let frame = 0;
    let queued = 0;
    let lastWheel = -Infinity;
    let lastDirection = 0;
    let touch: Touch | null = null;
    let swiped = false;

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

    function turn(index: number) {
      if (index === target) return;
      cancelAnimationFrame(frame);
      target = index;
      const from = position;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / 720));
        const eased = 1 - (1 - progress) ** 3 * (1 + 3 * progress);
        position = from + (target - from) * eased;
        draw();
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          frame = 0;
          if (queued) snap(target + queued);
        }
      };
      frame = requestAnimationFrame(tick);
    }

    function snap(index: number) {
      queued = 0;
      const { start, length } = range();
      const top = window.scrollY + start + length * index / (count - 1);
      window.scrollTo({ top, behavior: "instant" });
      turn(index);
    }

    function advance(direction: number) {
      const next = target + direction;
      if (next < 0 || next >= count) return false;
      if (frame) queued = direction;
      else snap(next);
      return true;
    }

    function pinned() {
      const { top, start, end } = range();
      const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      return (start <= 1 || top <= header + 1) && end >= -1;
    }

    const onWheel = (event: WheelEvent) => {
      if (!event.cancelable || event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      const continuing = event.timeStamp - lastWheel < 180 &&
        (direction === lastDirection || Math.abs(event.deltaY) < 4);

      if (!pinned()) {
        const { start, end } = range();
        const distance = direction > 0 ? start : -end;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
        if (distance <= 0 || distance > Math.abs(event.deltaY) * unit) return;
        snap(direction > 0 ? 0 : count - 1);
      } else if (!continuing && !advance(direction) && !frame) {
        return;
      }

      // Only captured gestures suppress their momentum. Outward scrolling stays native.
      event.preventDefault();
      lastWheel = event.timeStamp;
      if (!continuing) lastDirection = direction;
    };

    const onTouchStart = (event: TouchEvent) => {
      touch = event.touches.length === 1 && pinned() ? event.touches[0] : null;
      swiped = false;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1 || !event.cancelable) return;
      if (swiped) {
        event.preventDefault();
        return;
      }
      const point = event.touches[0];
      const delta = touch.clientY - point.clientY;
      if (Math.abs(delta) <= Math.abs(touch.clientX - point.clientX)) return;
      const direction = Math.sign(delta);
      if (target + direction < 0 || target + direction >= count) return;
      event.preventDefault();
      if (Math.abs(delta) >= 16) swiped = advance(direction);
    };

    const sync = () => turn(currentStep());

    navigate.current = snap;
    draw();
    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      navigate.current = null;
      cancelAnimationFrame(frame);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [animated, count]);

  function select(index: number) {
    navigate.current?.(index);
  }

  return { animated, section, stage, active, select };
}
