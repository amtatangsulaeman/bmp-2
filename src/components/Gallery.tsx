"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { FlowPattern } from "@/components/FlowPattern";

// Staggered editorial gallery — left column sits higher, right column drops
// down, echoing the reference layout. Maritime / coal-handling (Unsplash).
const gallery = [
  {
    src: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1400&q=80",
    caption: "Floating Crane saat transshipment — Tanjung Bara, Sangatta",
    ratio: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1610552050890-fe99536c2615?auto=format&fit=crop&w=1400&q=80",
    caption: "Operasional bongkar muat batubara, 24 jam non-stop",
    ratio: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1400&q=80",
    caption: "Crane bongkar muat di area anchorage KPC",
    ratio: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1400&q=80",
    caption: "Bulk carrier menanti muatan ekspor batubara",
    ratio: "aspect-[4/3]",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: ".gallery-head", start: "top 75%" },
        })
        .from(".gallery-heading", { y: 48, opacity: 0, duration: 1.1 });

      gsap.from(".gallery-item", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".gallery-grid", start: "top 80%" },
      });

      // Parallax drift on each gallery photo as it scrolls through view.
      gsap.utils.toArray<HTMLElement>(".gallery-parallax").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -15 },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="galeri"
      ref={sectionRef}
      className="relative px-6 py-24 md:px-12 md:py-36"
    >
      {/* Faint flowing pattern (no gradient on content sections) */}
      <FlowPattern
        variant="blue"
        opacity={0.1}
        position="center"
        className="absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1600px]">
      <div className="gallery-head">
        <h2 className="gallery-heading max-w-2xl font-display text-3xl font-medium leading-[1.05] tracking-tight text-ink md:text-5xl lg:text-6xl">
          Operasional di <span className="italic text-bmp-red">lapangan</span>.
        </h2>
      </div>

      {/* Staggered editorial gallery — two columns, right column offset down */}
      <div className="gallery-grid mt-16 grid grid-cols-1 gap-[72px] sm:grid-cols-2 md:mt-24">
        <div className="flex flex-col gap-[72px]">
          {gallery
            .filter((_, i) => i % 2 === 0)
            .map((item) => (
              <figure key={item.src} className="gallery-item">
                <div className={`relative w-full overflow-hidden bg-black/5 ${item.ratio}`}>
                  <div className="gallery-parallax absolute inset-x-0 -top-[15%] h-[130%]">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-sm text-ink-soft">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
        </div>

        <div className="flex flex-col gap-[72px] sm:mt-24">
          {gallery
            .filter((_, i) => i % 2 === 1)
            .map((item) => (
              <figure key={item.src} className="gallery-item">
                <div className={`relative w-full overflow-hidden bg-black/5 ${item.ratio}`}>
                  <div className="gallery-parallax absolute inset-x-0 -top-[15%] h-[130%]">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-sm text-ink-soft">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
        </div>
      </div>
      </div>
    </section>
  );
}
