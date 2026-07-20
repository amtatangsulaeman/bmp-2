"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { services } from "@/lib/company";

function ServiceRow({
  service,
  isOpen,
  onToggle,
}: {
  service: (typeof services)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const detailRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  // Animate the detail panel height open/closed whenever isOpen changes.
  useIsomorphicLayoutEffect(() => {
    const el = detailRef.current;
    if (!el) return;

    if (!mounted.current) {
      mounted.current = true;
      gsap.set(el, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    gsap.killTweensOf(el);
    if (isOpen) {
      gsap.set(el, { height: "auto" });
      const full = el.offsetHeight;
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height: full, opacity: 1, duration: 0.55, ease: "expo.out", onComplete: () => gsap.set(el, { height: "auto" }) }
      );
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: "expo.inOut" });
    }
  }, [isOpen]);

  return (
    <article
      className={`service-row group border-b border-black/10 transition-colors duration-300 ${
        isOpen ? "bg-black/[0.02]" : "hover:bg-black/[0.02]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="grid w-full grid-cols-1 items-center gap-2 py-7 text-left md:grid-cols-12 md:gap-8 md:px-2"
      >
        <span className="font-display text-base tabular-nums text-haven-blue md:col-span-1 md:text-lg">
          {service.no}
        </span>

        <h3
          className={`text-xl font-normal tracking-tight transition-all duration-300 md:col-span-7 md:text-2xl ${
            isOpen
              ? "text-haven-blue md:translate-x-1"
              : "text-ink group-hover:text-haven-blue md:group-hover:translate-x-1"
          }`}
        >
          {service.title}
        </h3>

        <span className="hidden text-xs uppercase tracking-[0.15em] text-ink-soft md:col-span-3 md:block md:text-right">
          {service.tag}
        </span>

        {/* Plus / minus toggle icon */}
        <span className="hidden md:col-span-1 md:flex md:justify-end">
          <span className="relative h-4 w-4">
            <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-ink" />
            <span
              className={`absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform duration-300 ${
                isOpen ? "rotate-90" : "rotate-0"
              }`}
            />
          </span>
        </span>
      </button>

      {/* Expanding detail panel */}
      <div ref={detailRef} className="overflow-hidden" style={{ height: 0 }}>
        <div className="grid grid-cols-1 gap-3 pb-8 md:grid-cols-12 md:gap-8 md:px-2">
          <p className="text-base leading-relaxed text-ink-soft md:col-span-7 md:col-start-2 md:text-lg">
            {service.desc}
          </p>
          <span className="text-xs uppercase tracking-[0.15em] text-haven-blue md:hidden">
            {service.tag}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: ".services-head", start: "top 75%" },
        })
        .from(".services-heading", { y: 48, opacity: 0, duration: 1.1 });

      gsap.from(".service-row", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".services-list", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="layanan"
      ref={sectionRef}
      className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36"
    >
      <div className="services-head">
        <h2 className="page-sub mt-8 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
          Comprehensive floating crane solutions for all your maritime lifting and transportation needs{" "}
          <span className="italic text-bmp-red">batubara</span>.
        </h2>
      </div>

      <div className="services-list mt-16 border-t border-black/10 md:mt-24">
        {services.map((service, i) => (
          <ServiceRow
            key={service.no}
            service={service}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
          />
        ))}
      </div>
    </section>
  );
}
