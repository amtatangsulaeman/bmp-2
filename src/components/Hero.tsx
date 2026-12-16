"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { FlowPattern } from "@/components/FlowPattern";

const headlineLines = [
  <>Profesional</>,
  <>
    <span className="italic text-bmp-red">Floating Crane</span> 
  </>,
  <>Services</>,
];

// position: crop focus, so the crane stays in frame on narrow (portrait) screens.
const heroImages = [
  { src: "/images/crane-1.jpg", position: "48% center" },
  { src: "/images/crane-2.jpg", position: "62% center" },
  { src: "/images/crane-3.jpg", position: "50% center" },
  { src: "/images/crane-4.jpg", position: "62% center" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Load hero photos progressively: the active one plus the next, not all four at once.
  const [loaded, setLoaded] = useState(2);
  useEffect(() => {
    setLoaded((n) => Math.max(n, Math.min(active + 2, heroImages.length)));
  }, [active]);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Intro: headline mask-reveal on load, then image fades in below.
      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.3 })
        .from(".hero-line-inner", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.12,
        })
        .from(".hero-desc", { y: 24, opacity: 0, duration: 1 }, "-=0.6")
        .from(".hero-media", { opacity: 0, duration: 1.2 }, "-=0.8");
      // No scroll parallax here: it needs an oversized frame, which crops the 3:2 banner photos.

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Auto-rotate the carousel every 4.5s with a soft crossfade.
  useIsomorphicLayoutEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % heroImages.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section ref={heroRef} className="relative">
      {/* Soft brand gradient wash behind the hero */}
      <div className="bmp-grad-corner bmp-fade-y-soft pointer-events-none absolute inset-x-0 top-0 h-screen" />
      {/* Flowing-line accent, top-right corner — fades toward the headline */}
      <FlowPattern
        variant="blue"
        opacity={0.32}
        className="bmp-fade-tr absolute right-0 top-0 h-[520px] w-[62%] md:h-[640px] md:w-[52%]"
      />
      <div className="hero-stage relative">
        {/* Text block — sits at the top */}
        <div className="hero-textlayer mx-auto max-w-[1600px] px-6 pt-40 md:px-12 md:pt-52">
          <h1 className="font-display text-[2.75rem] font-medium leading-[1.12] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-[6.5rem]">
            {headlineLines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <span className="hero-line-inner block">{line}</span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12">
            <p className="hero-desc col-span-1 max-w-xl text-base font-normal leading-relaxed text-ink-soft md:col-span-6 md:col-start-7 md:text-lg">
              PT Bintang Meranti Persada mengoperasikan 2 unit Floating Crane
              untuk bongkar muat dan transshipment batubara di kawasan PT Kaltim
              Prima Coal (KPC), Tanjung Bara, Sangatta — beroperasi 24 jam,
              aman, dan andal.
            </p>
          </div>

        </div>

        {/* Phones: tall frame so the banner has presence (crop focus keeps the crane in view). Larger screens: 3:2 frame matching the photos, so nothing is cropped. */}
        <div className="hero-media relative mt-12 h-[72svh] w-full overflow-hidden sm:mt-16 sm:aspect-[3/2] sm:h-auto bg-black/5 md:mt-24">
          <div className="hero-media-inner absolute inset-0">
            {heroImages.slice(0, loaded).map(({ src, position }, i) => (
              <Image
                key={src}
                src={src}
                alt="Operasional Floating Crane PT Bintang Meranti Persada"
                fill
                priority={i === 0}
                quality={80}
                sizes="100vw"
                style={{ objectPosition: position }}
                className={`object-cover transition-opacity duration-[1200ms] ease-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Carousel indicators */}
          <div className="absolute bottom-7 left-6 z-10 flex gap-2 md:left-12">
            {heroImages.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setActive(i)}
                className={`relative h-1 rounded-full transition-all duration-500 after:absolute after:-inset-x-1 after:-inset-y-5 after:content-[''] ${
                  i === active ? "w-8 bg-white" : "w-3 bg-white/50"
                }`}
              />
            ))}
          </div>

          <span className="absolute bottom-7 right-6 z-10 hidden text-xs uppercase tracking-[0.2em] text-white/80 md:right-12 md:block">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
