"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

type Unit = {
  name: string;
  spec: string;
  image: string;
  caption: string;
};

const units: Unit[] = [
  {
    name: "FC Sumber 1001",
    spec: "Yuchai · SWL 45 ton",
    image:
      "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1600&q=80",
    caption: "FC Sumber 1001 — KPC Tanjung Bara, Sangatta",
  },
  {
    name: "FC Sumber 1002",
    spec: "Weichai · SWL 55 ton",
    image:
      "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=80",
    caption: "FC Sumber 1002 — KPC Tanjung Bara, Sangatta",
  },
];

// Left-hand spec rows (name ↔ detail).
const specs: { label: string; detail: string }[] = [
  { label: "Pabrikan", detail: "Pabrikan China" },
  { label: "Tipe", detail: "Floating Crane" },
  { label: "Duty Class", detail: "A6 — Heavy Duty Continuous" },
  { label: "Fungsi", detail: "Bongkar muat & transshipment" },
  { label: "Status", detail: "Aktif beroperasi" },
];

export default function ProjectsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const frameRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const moveX = useRef<((v: number) => void) | null>(null);
  const moveY = useRef<((v: number) => void) | null>(null);
  const sideRef = useRef<"prev" | "next">("next");

  const go = (dir: number) =>
    setActive((i) => (i + dir + units.length) % units.length);

  // Cursor-follow Prev/Next label inside the image frame.
  const handleFrameEnter = () => {
    gsap.to(cursorRef.current, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power2.out" });
  };
  const handleFrameLeave = () => {
    gsap.to(cursorRef.current, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: "power2.out" });
  };
  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    moveX.current?.(x);
    moveY.current?.(y);

    const side = x < rect.width / 2 ? "prev" : "next";
    if (side !== sideRef.current && labelRef.current) {
      sideRef.current = side;
      labelRef.current.textContent = side === "prev" ? "Prev" : "Next";
    }
  };
  const handleFrameClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    go(e.clientX - rect.left < rect.width / 2 ? -1 : 1);
  };

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Smooth cursor-follow movers for the floating Prev/Next label.
      gsap.set(cursorRef.current, { autoAlpha: 0, scale: 0.6, xPercent: -50, yPercent: -50 });
      moveX.current = gsap.quickTo(cursorRef.current, "x", { duration: 0.4, ease: "power3.out" });
      moveY.current = gsap.quickTo(cursorRef.current, "y", { duration: 0.4, ease: "power3.out" });

      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: ".projects-head", start: "top 75%" },
        })
        .from(".projects-heading", { y: 48, opacity: 0, duration: 1.1 })
        .from(".projects-desc", { y: 24, opacity: 0, duration: 0.9 }, "-=0.7")
        .from(
          ".spec-row",
          { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 },
          "-=0.5"
        );

      gsap.from(".projects-media", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".projects-media", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = units[active];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        {/* Left column — heading, description, spec list */}
        <div className="projects-head flex flex-col">
          <h2 className="projects-heading max-w-md font-display text-3xl font-medium leading-[1.05] tracking-tight text-ink md:text-5xl">
            Dua unit <span className="italic text-bmp-red">Floating Crane</span>, beroperasi penuh.
          </h2>

          <p className="projects-desc mt-8 max-w-md text-base leading-relaxed text-ink-soft">
            FC Sumber 1001 &amp; FC Sumber 1002 — buatan pabrikan China, Duty
            Class A6 (Heavy Duty - Continuous), aktif beroperasi di perairan KPC
            Tanjung Bara, Sangatta.
          </p>

          <div className="mt-12 md:mt-16">
            {specs.map((row) => (
              <div
                key={row.label}
                className="spec-row flex items-baseline justify-between border-b border-black/10 py-4 first:border-t"
              >
                <span className="text-base text-ink">{row.label}</span>
                <span className="text-base text-ink-soft">{row.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — large image carousel */}
        <div className="projects-media flex flex-col">
          <div
            ref={frameRef}
            onMouseEnter={handleFrameEnter}
            onMouseLeave={handleFrameLeave}
            onMouseMove={handleFrameMove}
            onClick={handleFrameClick}
            className="relative aspect-[4/5] w-full cursor-none overflow-hidden bg-black/5"
          >
            {units.map((unit, i) => (
              <Image
                key={unit.name}
                src={unit.image}
                alt={unit.caption}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover transition-opacity duration-[900ms] ease-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {/* Floating label that follows the cursor (Prev on left, Next on right) */}
            <div
              ref={cursorRef}
              className="pointer-events-none absolute left-0 top-0 z-10"
            >
              <span
                ref={labelRef}
                className="font-display text-5xl font-medium text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] md:text-7xl"
              >
                Next
              </span>
            </div>
          </div>

          {/* Footer row — index + caption */}
          <div className="mt-5 flex items-baseline justify-between border-t border-black/10 pt-4">
            <span className="text-sm tabular-nums text-ink">
              {active + 1}/{units.length}
            </span>
            <span className="text-sm text-ink-soft">
              {current.name} · {current.spec}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
