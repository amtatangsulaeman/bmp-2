"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Fleet & Equipment", href: "/armada" },
  { label: "Services", href: "/layanan" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuWrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  // Phones: once scrolled, the header becomes a solid bar so it never sits see-through over content.
  const [scrolled, setScrolled] = useState(false);
  const openRef = useRef(open);
  openRef.current = open;

  // Springy width grow on hover. Driven by the `.menu-pill-grow` CSS rule
  // (max-width transition + :hover) so it works even if GSAP is unavailable.
  // We deliberately avoid writing an inline max-width here, because an inline
  // style would override the CSS :hover rule and re-introduce the dependency
  // on GSAP. These handlers only ensure no stale inline width lingers.
  const handleMenuEnter = () => {
    if (open || !menuWrapRef.current) return;
    gsap.set(menuWrapRef.current, { clearProps: "maxWidth" });
  };
  const handleMenuLeave = () => {
    if (!menuWrapRef.current) return;
    gsap.set(menuWrapRef.current, { clearProps: "maxWidth" });
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".header-item", {
        y: -20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.2,
        // Drop the leftover transform: it would become the containing block of the mobile menu panel.
        clearProps: "transform",
      });
    }, headerRef);

    // Hide logo + "Let's Talk" when scrolling down; reveal them at the top.
    // The Menu pill stays visible at all times.
    const fadeEls = headerRef.current?.querySelectorAll(".header-fade");
    if (!fadeEls) return () => ctx.revert();
    let lastY = window.scrollY;
    let hidden = false;

    const footer = document.getElementById("footer");

    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY;
      setScrolled(y > 8);

      // Phones keep the logo visible: the header is a compact solid bar there.
      if (window.innerWidth < 640) {
        if (hidden) {
          gsap.to(fadeEls, { y: 0, autoAlpha: 1, duration: 0.3, ease: "power3.out" });
          hidden = false;
        }
        lastY = y;
        if (footer) setOverFooter(footer.getBoundingClientRect().top <= 72);
        return;
      }

      if (y <= 8 && hidden) {
        gsap.to(fadeEls, { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" });
        hidden = false;
      } else if (goingDown && y > 120 && !hidden) {
        gsap.to(fadeEls, { y: -16, autoAlpha: 0, duration: 0.45, ease: "power3.out" });
        hidden = true;
      }
      lastY = y;

      // Switch the menu to a light theme once the (blue) footer reaches the
      // header area, so the pill/dropdown stays readable against it.
      if (footer) {
        const top = footer.getBoundingClientRect().top;
        setOverFooter(top <= 96);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  const mounted = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    // Skip animation on first mount; keep panel hidden.
    if (!mounted.current) {
      mounted.current = true;
      gsap.set(panel, { display: "none", height: 0, opacity: 0 });
      return;
    }

    // Kill any in-flight tweens so rapid toggles don't stack/jump.
    gsap.killTweensOf(panel);
    gsap.killTweensOf(panel.querySelectorAll(".menu-item"));

    if (open) {
      // Snap the pill back to its base width so the panel aligns.
      if (menuWrapRef.current) {
        gsap.to(menuWrapRef.current, {
          maxWidth: 460,
          duration: 0.45,
          ease: "power2.out",
        });
      }

      gsap.set(panel, { display: "block", height: "auto" });
      const full = panel.offsetHeight; // measure natural height for a smooth tween

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(
          panel,
          { height: 0, opacity: 0 },
          { height: full, opacity: 1, duration: 0.65 }
        )
        // Release the fixed height so the panel stays fluid after opening.
        .set(panel, { height: "auto" })
        .fromTo(
          panel.querySelectorAll(".menu-item"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06 },
          0.12
        );
    } else {
      // Drop any inline max-width left on the pill so the CSS :hover grow
      // (.menu-pill-grow) takes over again once the menu is closed.
      if (menuWrapRef.current) {
        gsap.set(menuWrapRef.current, { clearProps: "maxWidth" });
      }
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.45,
        ease: "expo.inOut",
        onComplete: () => gsap.set(panel, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div className={`relative mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 transition-colors duration-300 sm:items-start ${
          scrolled || open
            ? overFooter
              ? "max-sm:bg-haven-blue"
              : "max-sm:bg-white/90 max-sm:shadow-sm max-sm:backdrop-blur-md"
            : ""
        } sm:bg-transparent sm:gap-6 sm:px-6 sm:py-6 md:px-12`}>
        {/* Logo */}
        <a
          href="#"
          className={`header-item header-fade block shrink-0 sm:mt-1 ${
            scrolled && overFooter ? "max-sm:rounded-md max-sm:bg-white max-sm:px-2 max-sm:py-1" : ""
          }`}
          aria-label="PT Bintang Meranti Persada"
        >
          <Image
            src="/logo/logo-main.png"
            alt="PT Bintang Meranti Persada"
            width={2456}
            height={439}
            priority
            className="h-7 w-auto sm:h-8 md:h-9"
          />
        </a>

        {/* Center menu pill + dropdown */}
        <div
          ref={menuWrapRef}
          data-menu-open={open}
          className="menu-pill-grow header-item flex-none max-sm:static sm:relative sm:min-w-0 sm:flex-1 sm:max-w-[460px]"
          onMouseEnter={handleMenuEnter}
          onMouseLeave={handleMenuLeave}
        >
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`group flex w-full items-center justify-between gap-4 px-4 py-3 text-base sm:px-6 sm:py-4 font-medium transition-colors duration-300 ${
              open
                ? overFooter
                  ? "rounded-md bg-white text-ink sm:rounded-b-none"
                  : "rounded-md bg-haven-blue text-white sm:rounded-b-none"
                : overFooter
                  ? "rounded-md bg-white text-ink backdrop-blur-md hover:bg-white/90"
                  : "rounded-md bg-white/90 text-ink backdrop-blur-md hover:bg-haven-blue hover:text-white sm:bg-white/50"
            }`}
          >
            <span>Menu</span>
            <span className="relative h-3 w-6">
              <span
                className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  open ? "-translate-y-1/2 rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  open ? "-translate-y-1/2 -rotate-45" : "translate-y-[3px]"
                }`}
              />
            </span>
          </button>

          <div
            ref={panelRef}
            style={{ display: "none" }}
            className={`absolute left-0 right-0 top-full -mt-px overflow-hidden rounded-b-md max-sm:inset-x-4 max-sm:top-[calc(100%+8px)] max-sm:mt-0 max-sm:max-h-[calc(100svh-84px)] max-sm:overflow-y-auto max-sm:rounded-md max-sm:shadow-xl ${
              overFooter ? "bg-white text-ink" : "bg-haven-blue text-white"
            }`}
          >
            <nav className="flex flex-col px-6 pb-8 pt-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`menu-item group/item flex items-center border-b py-4 text-xl font-normal sm:py-5 sm:text-2xl ${
                    overFooter ? "border-black/10" : "border-white/15"
                  }`}
                >
                  {/* Slide-in square marker on hover */}
                  <span
                    aria-hidden
                    className={`mr-0 inline-block h-2 w-2 -translate-x-2 rotate-45 scale-0 opacity-0 transition-all duration-500 ease-out group-hover/item:mr-5 group-hover/item:translate-x-0 group-hover/item:rotate-0 group-hover/item:scale-100 group-hover/item:opacity-100 ${
                      overFooter ? "bg-haven-blue" : "bg-white"
                    }`}
                  />
                  <span className="transition-transform duration-500 ease-out group-hover/item:translate-x-0">
                    {item.label}
                  </span>
                </a>
              ))}

              <a
                href="mailto:bintangmerantipersada@gmail.com"
                className={`menu-item mt-8 inline-flex items-center gap-1 text-sm hover:opacity-70 ${
                  overFooter ? "text-ink" : "text-white/90"
                }`}
              >
                bintangmerantipersada@gmail.com <span aria-hidden>↗</span>
              </a>
              <span
                className={`menu-item mt-3 text-sm ${
                  overFooter ? "text-ink-soft" : "text-white/70"
                }`}
              >
                KPC Tanjung Bara, Sangatta, Kutai Timur
              </span>
            </nav>
          </div>
        </div>

        {/* Let's Talk */}
        <a
          href="/contact"
          className="header-item header-fade mt-1 hidden whitespace-nowrap text-base sm:block font-medium text-ink transition-colors duration-300 hover:text-haven-blue"
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}
