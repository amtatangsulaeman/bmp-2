"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { identity, mission, values, timeline, strengths } from "@/lib/company";
import { FlowPattern } from "@/components/FlowPattern";

// Editorial imagery for the staggered statement bands (Unsplash placeholders).
const heritageImages = [
  "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80",
];

const precisionImages = [
  "https://images.unsplash.com/photo-1610552050890-fe99536c2615?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
];

export default function AboutPage() {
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
          y: 48,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: block, start: "top 82%" },
        });
      });

      // Timeline: draw the spine top→bottom, then stagger each milestone in.
      const tlSpine = ref.current?.querySelector<HTMLElement>(".timeline-spine");
      const tlItems = ref.current?.querySelectorAll<HTMLElement>(".timeline-item");
      if (tlSpine && tlItems && tlItems.length) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".timeline-list", start: "top 78%" },
        });
        tl.from(tlSpine, {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.9,
          ease: "power2.out",
        }).from(
          tlItems,
          {
            x: -24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.18,
          },
          "-=0.5"
        );
        // Pop each node as its row arrives.
        gsap.from(ref.current!.querySelectorAll(".timeline-node"), {
          scale: 0,
          duration: 0.5,
          ease: "back.out(2)",
          stagger: 0.18,
          scrollTrigger: { trigger: ".timeline-list", start: "top 78%" },
          delay: 0.5,
        });
      }

      // Soft parallax drift inside framed photos.
      gsap.utils.toArray<HTMLElement>(".about-parallax").forEach((el) => {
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
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative bg-off-white text-ink">
      {/* Soft brand gradient + flowing-line accent behind the intro */}
      <div className="bmp-grad-corner bmp-fade-y-soft pointer-events-none absolute inset-x-0 top-0 h-screen" />
      <FlowPattern
        variant="blue"
        opacity={0.32}
        className="bmp-fade-tr absolute right-0 top-0 h-[560px] w-[58%] md:h-[680px] md:w-[48%]"
      />

      {/* ───────────────── Hero — large centered statement ───────────────── */}
      <div className="relative mx-auto max-w-[1300px] px-6 pt-44 text-center md:px-12 md:pt-64">
        <span className="page-sub text-xs uppercase tracking-[0.25em] text-haven-blue">
          Tentang Kami
        </span>
        <h1 className="mx-auto mt-8 max-w-5xl font-display text-[2.4rem] font-medium leading-[1.08] tracking-tightest text-ink sm:text-5xl md:text-6xl lg:text-7xl">
          {[
            <>Didefinisikan oleh keselamatan,</>,
            <>
              keandalan, dan{" "}
              <span className="italic text-bmp-red">profesionalisme</span>.
            </>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span className="page-line-inner block">{line}</span>
            </span>
          ))}
        </h1>
        <p className="page-sub mx-auto mt-10 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          PT Bintang Meranti Persada lahir dari gabungan dua grup pelayaran besar
          — mengoperasikan armada Floating Crane untuk pengangkutan dan
          transshipment batubara di kawasan PT Kaltim Prima Coal, Tanjung Bara,
          Sangatta.
        </p>
      </div>

      {/* ───────────── Heritage — staggered side-by-side imagery ───────────── */}
      <div className="reveal-block mx-auto mt-28 max-w-[1600px] px-6 md:mt-44 md:px-12">
        <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-8">
          {heritageImages.map((src, i) => (
            <figure
              key={src}
              className="reveal relative aspect-[3/4] overflow-hidden rounded-md bg-black/5"
              style={{ marginTop: i === 1 ? "12%" : i === 2 ? "24%" : "0" }}
            >
              <div className="about-parallax absolute inset-x-0 -top-[8%] h-[116%]">
                <Image
                  src={src}
                  alt="Armada & operasional PT Bintang Meranti Persada"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 md:mt-28 md:grid-cols-12 md:gap-8">
          <h2 className="reveal col-span-1 font-display text-3xl font-medium leading-[1.1] tracking-tight md:col-span-6 md:text-5xl">
            Dua grup pelayaran. Satu <span className="italic text-bmp-red">komitmen</span>.
          </h2>
          <div className="reveal col-span-1 flex flex-col gap-6 text-base leading-relaxed text-ink-soft md:col-span-5 md:col-start-8 md:text-lg">
            <p>
              Didirikan pada 17 Mei 2024, PT Bintang Meranti Persada (BMP)
              merupakan entitas usaha gabungan dari{" "}
              <span className="text-ink">PT Bintang Manunggal Pratama</span> —
              pemilik armada termasuk FC Sumber 1001 &amp; 1002 — dan{" "}
              <span className="text-ink">PT Menara Bahtera Perkasa</span>, grup
              berpengalaman di pengangkutan batubara dan komoditas curah kering.
            </p>
            <p>
              Memegang IUJP bidang Pengangkutan SBU (Batubara) Menggunakan
              Tongkang, BMP menjadi mitra resmi dalam rantai pasok batubara
              nasional di kawasan KPC Tanjung Bara, Sangatta — melakukannya
              dengan benar, di setiap langkah.
            </p>
          </div>
        </div>
      </div>

      {/* ───────────── Statement band — big quote on blue ───────────── */}
      <div className="reveal-block relative left-1/2 mt-32 w-screen -translate-x-1/2 overflow-hidden bg-haven-blue py-28 text-white md:mt-48 md:py-44">
        <FlowPattern
          variant="cream"
          opacity={0.1}
          position="center"
          className="absolute inset-0"
        />
        <div className="relative mx-auto max-w-[1400px] px-6 md:px-12">
          <p className="reveal max-w-5xl font-display text-2xl font-light leading-[1.25] tracking-tight md:text-4xl lg:text-5xl">
            “Menjadi perusahaan pelayaran dan jasa pertambangan yang andal,
            profesional, dan terpercaya dalam mendukung operasional pengangkutan
            batubara di Kalimantan Timur.”
          </p>
          <div className="reveal mt-12 flex flex-wrap gap-3">
            {values.map((v) => (
              <span
                key={v}
                className="rounded-full border border-white/30 px-5 py-2 text-sm"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ───────────── No compromise — 3 images horizontal + mission ───────────── */}
      <div className="reveal-block mx-auto mt-32 max-w-[1600px] px-6 md:mt-48 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <h2 className="reveal col-span-1 font-display text-3xl font-medium leading-[1.1] tracking-tight md:col-span-5 md:text-5xl">
            Tanpa kompromi pada <span className="italic text-bmp-red">keselamatan</span>.
          </h2>
          <p className="reveal col-span-1 self-end text-base leading-relaxed text-ink-soft md:col-span-5 md:col-start-8 md:text-lg">
            Setiap unit beroperasi sesuai standar HSE KPC yang ketat dan standar
            keselamatan maritim internasional — 24 jam, dalam segala kondisi
            cuaca dan lingkungan laut.
          </p>
        </div>

        <div className="reveal mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-20 md:gap-8">
          {precisionImages.map((src) => (
            <figure
              key={src}
              className="relative aspect-[4/5] overflow-hidden rounded-md bg-black/5"
            >
              <div className="about-parallax absolute inset-x-0 -top-[8%] h-[116%]">
                <Image
                  src={src}
                  alt="Operasional Floating Crane — KPC Tanjung Bara"
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </figure>
          ))}
        </div>

        {/* Mission list */}
        <div className="reveal mt-20 grid grid-cols-1 gap-x-8 md:mt-28 md:grid-cols-12">
          <span className="col-span-1 text-xs uppercase tracking-[0.2em] text-haven-blue md:col-span-3">
            Misi Kami
          </span>
          <ol className="col-span-1 mt-6 flex flex-col md:col-span-9 md:mt-0">
            {mission.map((m, i) => (
              <li
                key={i}
                className="flex gap-6 border-b border-black/10 py-6 first:border-t"
              >
                <span className="font-display text-xl tabular-nums text-haven-blue md:text-2xl">
                  0{i + 1}
                </span>
                <span className="text-base leading-relaxed text-ink md:text-lg">
                  {m}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ───────────── Timeline — coloured full-bleed band ───────────── */}
      <div className="reveal-block relative left-1/2 mt-32 w-screen -translate-x-1/2 overflow-hidden md:mt-48">
        {/* Faint flowing pattern (no gradient on content sections) */}
        <FlowPattern
          variant="blue"
          opacity={0.1}
          position="center"
          className="absolute inset-0"
        />

        <div className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
          <h2 className="reveal font-display text-3xl font-medium tracking-tight text-ink md:text-5xl">
            Perjalanan <span className="italic text-bmp-red">kami</span>.
          </h2>

          {/* Vertical timeline: a line runs down the left, a node per milestone */}
          <ol className="timeline-list relative mt-16 md:mt-24">
            {/* the spine */}
            <span
              aria-hidden
              className="timeline-spine absolute left-[7px] top-2 bottom-2 w-px bg-haven-blue/25 md:left-[9px]"
            />
            {timeline.map((item, i) => (
              <li
                key={item.date}
                className="timeline-item relative grid grid-cols-1 gap-2 pb-20 pl-10 last:pb-0 md:grid-cols-12 md:gap-8 md:pb-28 md:pl-14"
              >
                {/* node */}
                <span
                  aria-hidden
                  className="timeline-node absolute left-0 top-1 flex h-[15px] w-[15px] items-center justify-center md:h-[19px] md:w-[19px]"
                >
                  <span className="h-[15px] w-[15px] rounded-full border-2 border-haven-blue bg-off-white md:h-[19px] md:w-[19px]" />
                  <span className="absolute h-[6px] w-[6px] rounded-full bg-haven-blue md:h-[7px] md:w-[7px]" />
                </span>

                <div className="md:col-span-3">
                  <span className="font-display text-base font-medium text-haven-blue md:text-xl">
                    {item.date}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-ink-soft/70">
                    Tahap {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-ink md:col-span-9 md:text-lg">
                  {item.event}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ───────────── Strengths grid ───────────── */}
      <div className="reveal-block mx-auto mt-32 max-w-[1600px] px-6 md:mt-48 md:px-12">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-5xl">
          Keunggulan &amp; <span className="italic text-bmp-red">kompetensi</span>.
        </h2>
        <div className="reveal mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {strengths.map((s) => (
            <div key={s.title} className="bg-off-white p-8 md:p-10">
              <h3 className="font-display text-lg font-medium tracking-tight text-haven-blue">
                {s.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ───────────── Identity table ───────────── */}
      <div className="reveal-block mx-auto mt-32 max-w-[1600px] px-6 pb-32 md:mt-48 md:px-12 md:pb-48">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-5xl">
          Identitas <span className="italic text-bmp-red">perusahaan</span>.
        </h2>
        <dl className="reveal mt-12 border-t border-black/10 md:mt-16">
          {identity.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 border-b border-black/10 py-5 md:grid-cols-12 md:gap-8"
            >
              <dt className="text-sm uppercase tracking-[0.12em] text-ink-soft md:col-span-4">
                {row.label}
              </dt>
              <dd className="text-base text-ink md:col-span-8 md:text-lg">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
