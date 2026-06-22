"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { company } from "@/lib/company";
import { FlowPattern } from "@/components/FlowPattern";

const credentials = [
  { title: "Izin Usaha Jasa Pertambangan (IUJP)", year: "Aktif" },
  { title: "Pengangkutan SBU Batubara — Tongkang", year: "Terdaftar" },
  { title: "No. Registrasi 1871885", year: "2024" },
  { title: "2 Unit Floating Crane Beroperasi", year: "2025" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.2 })
        .from(".contact-line-inner", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.12,
        })
        .from(".contact-sub", { y: 24, opacity: 0, duration: 0.9 }, "-=0.6");

      gsap.from(".contact-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".contact-body", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet — open the user's mail client with the form contents.
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `Permintaan dari ${data.get("nama") || "Website"}`
    );
    const body = encodeURIComponent(
      `Nama: ${data.get("nama")}\nPerusahaan: ${data.get("perusahaan")}\nEmail: ${data.get(
        "email"
      )}\nTelepon: ${data.get("telepon")}\n\nPesan:\n${data.get("pesan")}`
    );
    window.location.href = `mailto:bintangmerantipersada@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-off-white text-ink">
      {/* Brand gradient + flowing-line accent behind the hero */}
      <div className="bmp-grad-corner bmp-fade-y-soft pointer-events-none absolute inset-x-0 top-0 h-screen" />
      <FlowPattern
        variant="blue"
        opacity={0.32}
        className="bmp-fade-tr absolute right-0 top-0 h-[520px] w-[58%] md:h-[640px] md:w-[46%]"
      />

      {/* Hero */}
      <div className="relative mx-auto max-w-[1600px] px-6 pt-40 md:px-12 md:pt-52">
        <h1 className="font-display text-[2.75rem] font-medium leading-[1.08] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-[6.5rem]">
          {[
            <>Mari wujudkan</>,
            <>
              <span className="italic text-bmp-red">rencana Anda</span>.
            </>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span className="contact-line-inner block">{line}</span>
            </span>
          ))}
        </h1>
        <p className="contact-sub mt-8 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
          Bicarakan kebutuhan pengangkutan dan transshipment batubara Anda dengan
          tim kami. Sampaikan detail proyek di bawah ini dan kami akan segera
          menghubungi Anda.
        </p>
      </div>

      {/* Body */}
      <div className="contact-body mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 pb-32 pt-20 md:grid-cols-12 md:gap-12 md:px-12 md:pt-28">
        {/* Left — email, offices, leadership, credentials */}
        <div className="contact-reveal flex flex-col gap-12 md:col-span-5">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-ink-soft">
              Email
            </div>
            <a
              href={`mailto:${company.email}`}
              className="mt-2 inline-flex items-start gap-1 font-display text-xl font-normal leading-snug tracking-tight text-ink transition-colors duration-300 hover:text-haven-blue md:text-2xl"
            >
              {company.email}
              <span aria-hidden className="text-base">
                ↗
              </span>
            </a>
          </div>

          {/* Offices */}
          <div className="flex flex-col gap-6">
            {company.offices.map((office) => (
              <div key={office.label}>
                <div className="text-xs uppercase tracking-[0.18em] text-haven-blue">
                  {office.label}
                </div>
                <p className="mt-2 text-base leading-relaxed text-ink-soft">
                  {office.address}
                </p>
              </div>
            ))}
          </div>

          {/* Leadership */}
          <div className="border-t border-black/10 pt-8">
            <div className="text-xs uppercase tracking-[0.18em] text-ink-soft">
              Pimpinan
            </div>
            <ul className="mt-5 flex flex-col">
              {company.leadership.map((p) => (
                <li
                  key={p.role}
                  className="flex items-baseline justify-between gap-6 border-b border-black/10 py-4 first:border-t"
                >
                  <span className="text-sm uppercase tracking-[0.12em] text-ink-soft">
                    {p.role}
                  </span>
                  <span className="font-display text-base text-ink">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Credentials */}
          <div className="border-t border-black/10 pt-8">
            <div className="text-xs uppercase tracking-[0.18em] text-ink-soft">
              Legalitas &amp; Operasional
            </div>
            <ul className="mt-5 flex flex-col">
              {credentials.map((cred) => (
                <li
                  key={cred.title}
                  className="flex items-baseline justify-between gap-6 border-b border-black/10 py-4"
                >
                  <span className="text-base text-ink">{cred.title}</span>
                  <span className="shrink-0 text-xs uppercase tracking-[0.15em] text-haven-blue">
                    {cred.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right — form */}
        <div className="contact-reveal md:col-span-6 md:col-start-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-md bg-haven-blue/5 p-10 text-center">
              <h3 className="font-display text-3xl font-medium tracking-tight text-haven-blue">
                Terima kasih.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Aplikasi email Anda akan terbuka untuk mengirim pesan. Tim kami
                akan segera menghubungi Anda.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <Field name="nama" label="Nama lengkap" required />
                <Field name="perusahaan" label="Perusahaan" />
              </div>
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <Field name="email" label="Email" type="email" required />
                <Field name="telepon" label="Telepon" type="tel" />
              </div>
              <Field name="pesan" label="Detail proyek / pesan" textarea required />

              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-center gap-2 self-start rounded-md bg-haven-blue px-8 py-4 text-base font-medium text-white transition-colors duration-300 hover:bg-ink"
              >
                Kirim Pesan
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
  textarea = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const base =
    "peer w-full border-b border-black/15 bg-transparent pb-3 pt-2 text-base text-ink outline-none transition-colors duration-300 placeholder:text-transparent focus:border-haven-blue";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          required={required}
          rows={4}
          placeholder={label}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={label}
          className={base}
        />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-0 top-2 origin-left text-base text-ink-soft transition-all duration-300 peer-focus:-translate-y-5 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.15em] peer-focus:text-haven-blue peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.15em] peer-[:not(:placeholder-shown)]:text-ink-soft"
      >
        {label}
        {required && <span className="text-bmp-red"> *</span>}
      </label>
    </div>
  );
}
