"use client";
import { useEffect } from "react";

export default function MotionLayer() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    const ar = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
    const co = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        co.unobserve(el);
        const to = Number(el.dataset.count || 0);
        const plus = el.dataset.plus === "1";
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1200);
          const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
          el.textContent = (plus ? "+" : "") + ar(v);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => co.observe(el));

    const img = document.getElementById("heroImg");
    const hdr = document.getElementById("top");
    let raf = false;
    const onScroll = () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (img && y < 520) img.style.transform = `scale(1.03) translateY(${(y * 0.09).toFixed(1)}px)`;
        hdr?.classList.toggle("sc", y > 8);
        raf = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      co.disconnect();
    };
  }, []);
  return null;
}
