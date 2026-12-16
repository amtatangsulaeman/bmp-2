"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { FlowPattern } from "@/components/FlowPattern";

// Three-photo band — middle tile carries the frosted caption.
const photos = [
  {
    src: "/images/crane-11.jpg",
    alt: "Operasional Floating Crane di perairan KPC",
    caption: null as string | null,
    // The crane sits right of centre; shift the crop so it stays in frame.
    position: "65% center",
  },
  {
    src: "/images/crane-12.jpg",
    alt: "Kawasan terminal batubara KPC Tanjung Bara",
    caption:
      "Salah satu terminal ekspor batubara tersibuk di dunia — kapasitas angkut melebihi 38 juta ton per tahun.",
    // The main crane sits on the left; shift the crop so it stays in frame.
    position: "25% center",
  },
  {
    src: "/images/crane-13.jpg",
    alt: "Crane bongkar muat batubara di anchorage",
    caption: null as string | null,
  },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      tl.from(".philosophy-heading", { y: 50, opacity: 0, duration: 1.1 })
        .from(
          ".philosophy-text",
          { y: 30, opacity: 0, duration: 0.9, stagger: 0.15 },
          "-=0.7"
        )
        .from(
          ".philosophy-stats",
          { y: 30, opacity: 0, duration: 0.9 },
          "-=0.5"
        );

      // Count-up: tween each numeric stat from 0 to its value, formatted with
      // thousands separators (id-ID), triggered when the stats row enters view.
      gsap.utils.toArray<HTMLElement>(".stat-number").forEach((el) => {
        const target = Number(el.dataset.value);
        if (!target) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 3.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".philosophy-stats",
            start: "top 85%",
            // Restart from 0 each time the section re-enters; reset when it
            // leaves the bottom so the next visit replays the full count.
            toggleActions: "restart none none reset",
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString("id-ID");
          },
        });
      });

      // Staggered reveal for the three-photo band.
      gsap.from(".photo-tile", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".philosophy-band", start: "top 80%" },
      });

      // Gentle parallax drift inside each photo as it scrolls through view.
      gsap.utils.toArray<HTMLElement>(".photo-parallax").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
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
      id="philosophy"
      ref={sectionRef}
      className="relative px-6 py-20 md:px-12 md:py-56"
    >
      {/* Faint flowing pattern (no gradient on content sections) */}
      <FlowPattern
        variant="blue"
        opacity={0.1}
        position="center"
        className="absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1600px]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <h2 className="philosophy-heading col-span-1 font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink md:col-span-7 md:text-5xl lg:text-6xl">
          Leading <span className="italic text-bmp-red">Maritime Solutions</span> Provider
          
        </h2>

        <div className="col-span-1 flex flex-col gap-6 md:col-span-4 md:col-start-9">
          <p className="philosophy-text text-base leading-relaxed text-ink-soft">
            Didirikan pada 17 Mei 2024, PT Bintang Meranti Persada merupakan
            entitas usaha gabungan dari dua grup pelayaran besar — PT Bintang
            Manunggal Pratama dan PT Menara Bahtera Perkasa.
          </p>
          <p className="philosophy-text text-base leading-relaxed text-ink-soft">
            Perusahaan memegang Izin Usaha Jasa Pertambangan (IUJP) bidang
            Pengangkutan SBU (Batubara) Menggunakan Tongkang, dan mengoperasikan
            FC Sumber 1001 &amp; FC Sumber 1002 di perairan PT Kaltim Prima Coal.
          </p>
        </div>
      </div>

      <div className="philosophy-stats mt-20 flex flex-col gap-12 md:mt-56 md:mb-24 md:flex-row md:flex-nowrap md:justify-between md:gap-8">
        {[
          { number: 2, suffix: " Unit", label: "Floating Crane Aktif" },
          { number: 3754110, suffix: " MT", label: "Total Muatan Dibongkar" },
          { number: 24, suffix: " Jam", label: "Operasional Non-Stop" },
          { text: "IUJP", label: "Izin Usaha Resmi" },
        ].map((stat) => (
          <div key={stat.label} className="shrink-0">
            <div className="font-display text-5xl font-light leading-none tracking-tight text-haven-blue md:text-6xl lg:text-7xl">
              {stat.number != null ? (
                <>
                  <span
                    className="stat-number tabular-nums"
                    data-value={stat.number}
                  >
                    0
                  </span>
                  {stat.suffix}
                </>
              ) : (
                stat.text
              )}
            </div>
            <div className="mt-4 text-xs uppercase tracking-[0.15em] text-ink-soft">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Three-photo band — caption overlaid on the middle tile with a frosted box */}
      <div className="philosophy-band mt-16 grid grid-cols-1 items-start gap-10 sm:grid-cols-3 md:mt-40">
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            style={{ "--step": `${i * 8}vh` } as CSSProperties}
            className="photo-tile relative h-[60vh] overflow-hidden bg-black/5 sm:h-screen sm:mt-[var(--step)]"
          >
            <div className="photo-parallax absolute inset-x-0 -top-[8%] h-[116%]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                quality={80}
                sizes="(max-width: 640px) 270vw, 120vw"
                className="object-cover"
                style={{ objectPosition: "position" in photo ? photo.position : "center" }}
              />
            </div>

            {photo.caption && (
              <figcaption className="absolute inset-x-4 bottom-4 rounded-md bg-white/15 p-5 text-white backdrop-blur-md md:inset-x-5 md:bottom-5 md:p-6">
                <p className="text-base font-light leading-snug md:text-lg">
                  {photo.caption}
                </p>
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      </div>
    </section>
  );
}
