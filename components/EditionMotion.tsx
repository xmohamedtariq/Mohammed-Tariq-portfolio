"use client";

import { useEffect } from "react";

/** Decorative, progressive-enhancement motion; content never depends on JS. */
export function EditionMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".edition");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-ed-depth]"));
    const progress = root.querySelector<HTMLElement>(".ed-progress");
    let raf = 0;
    let active: HTMLElement | null = null;
    let x = 0, y = 0;
    let observer: IntersectionObserver | undefined;
    const paint = () => {
      raf = 0;
      if (active) {
        active.style.setProperty("--ed-x", `${x.toFixed(3)}`);
        active.style.setProperty("--ed-y", `${y.toFixed(3)}`);
      }
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? Math.max(0, Math.min(1, window.scrollY / height)) : 0;
      progress?.style.setProperty("--ed-progress", String(ratio));
    };
    const schedule = () => { if (!raf) raf = window.requestAnimationFrame(paint); };
    const reset = (el: HTMLElement) => { el.style.removeProperty("--ed-x"); el.style.removeProperty("--ed-y"); };
    const pointer = (event: PointerEvent) => {
      if (reduce.matches || !fine.matches || event.pointerType === "touch") return;
      const el = event.currentTarget as HTMLElement;
      if (active && active !== el) reset(active);
      const bounds = el.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      active = el;
      x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      schedule();
    };
    const leave = (event: Event) => { const el = event.currentTarget as HTMLElement; reset(el); if (active === el) active = null; };
    const menu = root.querySelector<HTMLDetailsElement>(".ed-menu");
    const closeMenu = (event: Event) => { if (event.target instanceof Element && event.target.closest("a")) menu?.removeAttribute("open"); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); } };
    const onPreference = () => { if (reduce.matches || !fine.matches) { layers.forEach(reset); active = null; } };
    if ("IntersectionObserver" in window && !reduce.matches) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("ed-in-view");
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0.12 });
      root.querySelectorAll("[data-ed-reveal]").forEach(el => observer?.observe(el));
    }
    layers.forEach(el => { el.addEventListener("pointermove", pointer, { passive: true }); el.addEventListener("pointerleave", leave); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduce.addEventListener("change", onPreference);
    fine.addEventListener("change", onPreference);
    menu?.addEventListener("click", closeMenu);
    document.addEventListener("keydown", onKey);
    schedule();
    return () => {
      observer?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
      layers.forEach(el => { el.removeEventListener("pointermove", pointer); el.removeEventListener("pointerleave", leave); reset(el); });
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", onPreference);
      fine.removeEventListener("change", onPreference);
      menu?.removeEventListener("click", closeMenu);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}
