import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  X,
  FileText,
  Github,
  Linkedin,
  Sparkle,
  Minimize,
} from "lucide-react";
import gsap from "gsap";

export default function Header() {
  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [open, setOpen] = useState(false);

  const nav = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Reach", href: "#contact" },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/VedantSonavane",
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vedant-sonavane-33b426204/",
      icon: Linkedin,
    },
  ];

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }
    );
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (open) {
      gsap.fromTo(
        mobileMenuRef.current,
        {
          opacity: 0,
          y: -15,
          display: "none",
        },
        {
          opacity: 1,
          y: 0,
          display: "block",
          duration: 0.35,
          ease: "power3.out",
        }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () =>
          gsap.set(mobileMenuRef.current, {
            display: "none",
          }),
      });
    }
  }, [open]);

  const scrollToSection = (href) => {
    setOpen(false);

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-[100] px-3 pt-3 sm:px-5 md:px-8"
    >
      <div className="mx-auto max-w-5xl">

        {/* MAIN HEADER */}
        <div className="flex items-center justify-between rounded-full bg-white/60 backdrop-blur-xl border-b-2 border-white px-4 py-3 shadow-sm sm:px-6">

          {/* LOGO */}
          <button
            onClick={() => scrollToSection("#hero")}
            className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl"
          >
            VedDev
          </button>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex gap-6">
            {nav.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm text-neutral-700 hover:text-black transition"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-3">

            {/* SOCIALS */}
            <div className="flex gap-1 border-r border-black/10 pr-3">
              {socials.map((s) => {
                const Icon = s.icon;

                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="p-2 rounded-full text-neutral-600 hover:text-black hover:bg-black/5 transition"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            {/* RESUME */}
            <button
              onClick={() =>
                window.open(
                  "https://raw.githubusercontent.com/VedantSonavane/resume-/main/vednew.pdf",
                  "_blank"
                )
              }
              className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-600 hover:bg-black/5 transition"
            >
              Resume
              <FileText size={15} />
            </button>

            {/* GET A QUOTE */}
            <button
              onClick={() =>
                window.open(
                  "https://6s626jvdwh.zite.so",
                  "_blank"
                )
              }
              className="group flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm text-white hover:bg-neutral-800 transition"
            >
              Get a Quote

              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center rounded-full border border-black/10 bg-white/30 p-2 text-neutral-700 hover:bg-black/5 transition"
          >
            {open ? (
              <Minimize size={20} strokeWidth={1.8} />
            ) : (
              <Sparkle size={20} strokeWidth={1.8} />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          ref={mobileMenuRef}
          style={{ display: "none" }}
          className="md:hidden mt-3 rounded-2xl bg-white/90 backdrop-blur-xl p-5 shadow-xl"
        >

          {/* MOBILE NAV */}
          <div className="flex flex-col gap-2">
            {nav.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="px-3 py-2 text-black/80 text-left rounded-lg hover:bg-black/5 transition"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* MOBILE BOTTOM ACTIONS */}
          <div className="mt-5 flex items-center justify-between border-t pt-4">

            {/* SOCIALS */}
            <div className="flex gap-2">
              {socials.map((s) => {
                const Icon = s.icon;

                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="p-2 text-neutral-600 hover:text-black transition"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>

            {/* MOBILE ACTION BUTTONS */}
            <div className="flex gap-2">

              {/* RESUME */}
              <button
                onClick={() =>
                  window.open(
                    "https://raw.githubusercontent.com/VedantSonavane/resume-/main/vednew.pdf",
                    "_blank"
                  )
                }
                className="flex items-center gap-2 rounded-full text-neutral-600 border px-4 py-3 text-sm hover:bg-black/5 transition"
              >
                <FileText
                  size={15}
                  className="text-neutral-600"
                />

                Resume
              </button>

              {/* QUOTE */}
              <button
                onClick={() =>
                  window.open(
                    "https://6s626jvdwh.zite.so",
                    "_blank"
                  )
                }
                className="rounded-full bg-neutral-900 px-5 py-3 text-sm text-white hover:bg-neutral-800 transition"
              >
                Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}