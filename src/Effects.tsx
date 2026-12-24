import { useEffect, useLayoutEffect, useRef } from "react";
import { animate } from "motion/mini";
import { inView, stagger } from "motion";
import StackArt from "./StackArt";

const reduced = "(prefers-reduced-motion: reduce)";

export function useEntrance(selector: string, whenVisible = false) {
  const container = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = container.current;
    const preference = matchMedia(reduced);
    if (!node || preference.matches) return;
    let animation: ReturnType<typeof animate> | undefined;
    function start() {
      if (preference.matches) return;
      animation = animate(
        selector,
        {
          opacity: [0.25, 1],
          transform: ["translateY(10px)", "translateY(0)"],
        },
        { duration: 0.34, delay: stagger(0.055), ease: "easeOut" },
      );
    }
    const stop = whenVisible ? inView(node, start) : undefined;
    if (!whenVisible) start();
    function stopEntrance() {
      stop?.();
      animation?.cancel();
    }
    preference.addEventListener("change", stopEntrance, { once: true });
    return () => {
      preference.removeEventListener("change", stopEntrance);
      stopEntrance();
    };
  }, [selector, whenVisible]);
  return container;
}

export function Illustration() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const desktop = matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    function move(e: PointerEvent) {
      if (!desktop.matches || !node || window.scrollY > innerHeight) return;
      node.style.translate =
        (e.clientX / innerWidth - 0.5) * 16 +
        "px " +
        (e.clientY / innerHeight - 0.5) * 12 +
        "px";
    }
    function reset() {
      node?.style.removeProperty("translate");
    }
    desktop.addEventListener("change", reset);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      desktop.removeEventListener("change", reset);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} className="illustration">
      <StackArt />
    </div>
  );
}

export function Counter({ value }: { value: number | string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const label = String(value);
  useEffect(() => {
    const node = ref.current;
    const preference = matchMedia(reduced);
    if (!node || preference.matches) return;
    let frame = 0;
    const stop = inView(node, () => {
      if (preference.matches) return;
      const end = parseFloat(label);
      const decimals = label.split(".")[1]?.length ?? 0;
      const suffix = label.endsWith("+") ? "+" : "";
      const start = performance.now();
      function step(now: number) {
        if (!node) return;
        const t = Math.min(1, Math.max(0, (now - start) / 800));
        const done = t === 1 || preference.matches;
        node.textContent = done
          ? label
          : (end * (1 - (1 - t) ** 3)).toFixed(decimals) + suffix;
        if (!done) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    });
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [label]);
  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" ref={ref}>
        {label}
      </span>
    </>
  );
}
