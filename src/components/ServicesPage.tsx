"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { permits } from "@/lib/company";
import Services from "@/components/Services";
import { FlowPattern } from "@/components/FlowPattern";

export default function ServicesPage() {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.2 })
        .from(".page-line-inner", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".page-sub", { y: 24, opacity: 0, duration: 0.9 }, "-=0.6");

      gsap.from(".permit-row", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".permits", start: "top 82%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen bg-off-white text-ink">
      {/* Brand gradient + flowing-line accent behind the hero */}
      <div className="bmp-grad-corner bmp-fade-y-soft pointer-events-none absolute inset-x-0 top-0 h-screen" />
      <FlowPattern
        variant="blue"
        opacity={0.32}
        className="bmp-fade-tr absolute right-0 top-0 h-[520px] w-[58%] md:h-[640px] md:w-[46%]"
      />

      {/* Hero */}
      <div className="relative mx-auto max-w-[1600px] px-6 pt-40 md:px-12 md:pt-52">
        <span className="page-sub text-xs uppercase tracking-[0.2em] text-haven-blue">
          Our Services
        </span>
        <h1 className="mt-6 font-display text-[2.75rem] font-medium leading-[1.08] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-[6rem]">
          {[
            <>Floating Crane Services</>
            // <>
            //   rantai pasok <span className="italic text-bmp-red">batubara</span>.
            // </>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span className="page-line-inner block">{line}</span>
            </span>
          ))}
        </h1>
      </div>

      {/* Services accordion (reuses the existing component, heading hidden via wrapper) */}
      <div className="-mt-8">
        <Services />
      </div>

      {/* Permits & legality — on a soft coloured band */}
      <div className="relative">
        <div className="bmp-grad-warm pointer-events-none absolute inset-0" />
        <div className="permits relative mx-auto max-w-[1600px] px-6 pb-32 pt-24 md:px-12 md:pb-48 md:pt-32">
        <h2 className="font-display text-2xl font-medium tracking-tight md:text-4xl">
          Perizinan &amp; <span className="italic text-bmp-red">Legalitas</span>
        </h2>
        <div className="mt-12 border-t border-black/10">
          {permits.map((p) => (
            <div
              key={p.type}
              className="permit-row grid grid-cols-1 gap-2 border-b border-black/10 py-6 md:grid-cols-12 md:items-center md:gap-8"
            >
              <span className="font-display text-base text-ink md:col-span-3 md:text-lg">
                {p.type}
              </span>
              <span className="text-base leading-relaxed text-ink-soft md:col-span-7">
                {p.detail}
              </span>
              <span className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-haven-blue md:col-span-2 md:justify-end">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-haven-blue" />
                {p.status}
              </span>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
