"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

const headlineLines = [
  "Spesialis pengangkutan",
  "batubara floating crane.",
];

// Hero image carousel — maritime / coal-handling placeholders (Unsplash).
const heroImages = [
  "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=2000&q=80", // cargo ship at sea
  "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=2000&q=80", // port crane
  "https://images.unsplash.com/photo-1610552050890-fe99536c2615?auto=format&fit=crop&w=2000&q=80", // industrial port
  "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=2000&q=80", // bulk carrier
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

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

      // Scroll parallax: the photo inside the 100vh frame drifts as the user
      // scrolls past it, giving depth without breaking the layout.
      gsap.fromTo(
        ".hero-media-inner",
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-media",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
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
      <div className="hero-stage">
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

        {/* 100vh image below the text */}
        <div className="hero-media relative mx-6 mt-16 h-screen overflow-hidden rounded-md bg-black/5 md:mx-12 md:mt-24">
          <div className="hero-media-inner absolute inset-0 scale-125">
            {heroImages.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt="Operasional Floating Crane PT Bintang Meranti Persada"
                fill
                priority={i === 0}
                sizes="100vw"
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
                className={`h-1 rounded-full transition-all duration-500 ${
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
