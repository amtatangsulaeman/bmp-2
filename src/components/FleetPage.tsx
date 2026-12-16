"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { fleet, kpcContext } from "@/lib/company";
import { FlowPattern } from "@/components/FlowPattern";

export default function FleetPage() {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.2 })
        .from(".page-line-inner", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".page-sub", { y: 24, opacity: 0, duration: 0.9 }, "-=0.6");

      gsap.utils.toArray<HTMLElement>(".reveal-block").forEach((block) => {
        gsap.from(block.querySelectorAll(".reveal"), {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: block, start: "top 82%" },
        });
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
          Fleet & Equipment
        </span>
        <h1 className="mt-6 font-display text-[2.75rem] font-medium leading-[1.08] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-[6rem]">
          {[
            <>
              Our<span className="italic text-bmp-red">Floating</span>
            </>,
            <> 
              <span className="italic text-bmp-red">Crane</span> Fleet
            </>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span className="page-line-inner block">{line}</span>
            </span>
          ))}
        </h1>
        <p className="page-sub mt-8 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
          FC Sumber 1001 &amp; FC Sumber 1002 — buatan pabrikan China, Duty Class
          A6 (Heavy Duty — Continuous), beroperasi aktif di perairan KPC Tanjung
          Bara, Sangatta.
        </p>
      </div>

      {/* Units */}
      {fleet.map((unit, i) => (
        <div
          key={unit.name}
          className="reveal-block mx-auto mt-16 grid max-w-[1600px] grid-cols-1 gap-12 px-6 md:mt-36 md:grid-cols-2 md:gap-16 md:px-12"
        >
          {/* Image */}
          <div className={`reveal ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-black/5">
              <Image
                src={unit.image}
                alt={`${unit.name} — ${unit.caption}`}
                fill
                quality={80}
                sizes="(max-width: 768px) 220vw, 115vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-sm text-ink-soft">{unit.caption}</p>
          </div>

          {/* Specs */}
          <div className={`reveal ${i % 2 === 1 ? "md:order-1" : ""}`}>
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
                {unit.name}
              </h2>
              <span className="text-sm uppercase tracking-[0.15em] text-haven-blue">
                {unit.code}
              </span>
            </div>
            <dl className="mt-8 border-t border-black/10">
              {unit.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border-b border-black/10 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="shrink-0 text-sm uppercase tracking-[0.1em] text-ink-soft">
                    {spec.label}
                  </dt>
                  <dd className="text-base text-ink sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ))}

      {/* KPC context */}
      <div className="reveal-block mx-auto mt-20 max-w-[1600px] px-6 pb-20 md:mt-48 md:px-12 md:pb-48">
        <div className="reveal grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <h2 className="col-span-1 font-display text-2xl font-medium leading-snug tracking-tight md:col-span-5 md:text-4xl">
            Konteks operasional — Kawasan <span className="italic text-bmp-red">KPC</span>.
          </h2>
          <div className="col-span-1 md:col-span-6 md:col-start-7">
            <p className="text-base leading-relaxed text-ink-soft md:text-lg">
              {kpcContext.intro}
            </p>
            <ul className="mt-8 flex flex-col">
              {kpcContext.role.map((r, idx) => (
                <li
                  key={idx}
                  className="flex gap-4 border-b border-black/10 py-4 first:border-t"
                >
                  <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-haven-blue" />
                  <span className="text-base leading-relaxed text-ink-soft">
                    {r}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
