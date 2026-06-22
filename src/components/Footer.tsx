"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { FlowPattern } from "@/components/FlowPattern";

const footerNav = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Armada", href: "/armada" },
  { label: "Layanan", href: "/layanan" },
  { label: "Kontak", href: "/contact" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".footer-wordmark", {
        yPercent: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 70%" },
      });
      gsap.from(".footer-top", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: footerRef.current, start: "top 80%" },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden bg-haven-blue text-white"
    >
      {/* Flowing-line field across the footer, fading top & bottom */}
      <FlowPattern
        variant="cream"
        opacity={0.22}
        position="center"
        className="bmp-fade-y absolute inset-0"
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col px-6 pb-8 pt-10 md:px-12 md:pb-10 md:pt-12">
        {/* Top row: logo + nav (left), social (right) */}
        <div className="flex items-start justify-between">
          <div className="footer-top">
            <a
              href="#"
              aria-label="PT Bintang Meranti Persada"
              className="inline-block rounded-lg bg-white px-4 py-3"
            >
              <Image
                src="/logo/logo-main.png"
                alt="PT Bintang Meranti Persada"
                width={2456}
                height={439}
                className="h-7 w-auto"
              />
            </a>
            <nav className="mt-12 flex flex-col gap-2 md:mt-16">
              {footerNav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-lg text-white/90 transition-opacity hover:opacity-60"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-top flex flex-col items-end gap-2 text-right">
            <a
              href="mailto:bintangmerantipersada@gmail.com"
              className="inline-flex items-center gap-1 text-lg text-white/90 transition-opacity hover:opacity-60"
            >
              Email <span aria-hidden>↗</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-lg text-white/90 transition-opacity hover:opacity-60"
            >
              Instagram <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        {/* Recently-operating card, pinned to the right */}
        <div className="footer-top mt-12 flex justify-end md:mt-16">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <span className="inline-block h-2 w-2 bg-white" />
              Baru beroperasi
            </div>
            <a href="#projects" className="group mt-4 block">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80"
                  alt="FC Sumber 1002 — KPC Tanjung Bara"
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 text-sm text-white">
                  FC Sumber 1002
                </span>
                <span className="absolute bottom-3 right-3 text-sm text-white">
                  2025
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Giant wordmark filling the bottom */}
        <div className="mt-auto pt-20">
          <h2 className="footer-wordmark select-none font-display text-[22vw] font-bold leading-[0.8] tracking-tight text-white md:text-[17vw]">
            Bintang
          </h2>
        </div>

        {/* Bottom meta bar */}
        <div className="mt-8 flex items-end justify-between text-xs uppercase tracking-[0.15em] text-white/70 md:mt-10">
          <span>&copy; 2024—{new Date().getFullYear()}</span>
          <span>No. Reg. 1871885 · IUJP · Sangatta, Kaltim</span>
        </div>
      </div>
    </footer>
  );
}
