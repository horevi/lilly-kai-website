"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Menu } from "lucide-react";
import LotusDecoration from "./LotusDecoration";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/retreats", label: "Retreats" },
  { href: "/shop", label: "Shop", badge: "Soon" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(253,250,246,0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid var(--color-accent)"
            : "none",
          boxShadow: scrolled
            ? "0 2px 20px rgba(44,36,32,0.06)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <LotusDecoration
              size={32}
              color={scrolled ? "var(--color-primary)" : "#E8D5B7"}
              className="transition-all duration-500"
            />
            <div>
              <div
                className="font-heading font-light leading-none tracking-widest transition-colors duration-500"
                style={{
                  fontSize: "20px",
                  color: scrolled ? "var(--color-dark)" : "#FDFAF6",
                  letterSpacing: "0.18em",
                }}
              >
                LILLY KAI
              </div>
              <div
                className="section-label transition-colors duration-500"
                style={{
                  fontSize: "9px",
                  color: scrolled ? "var(--color-text-light)" : "rgba(253,250,246,0.65)",
                  letterSpacing: "0.22em",
                }}
              >
                WELLNESS CENTER
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative flex items-center gap-2 transition-colors duration-300 group"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: scrolled
                      ? isActive
                        ? "var(--color-primary)"
                        : "var(--color-text)"
                      : isActive
                      ? "var(--color-primary)"
                      : "rgba(253,250,246,0.85)",
                  }}
                >
                  {link.label}
                  {link.badge && (
                    <span
                      className="text-white rounded-sm px-1.5 py-0.5"
                      style={{
                        fontSize: "8px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        background: "var(--color-secondary)",
                      }}
                    >
                      {link.badge}
                    </span>
                  )}
                  <span
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                    style={{
                      width: isActive ? "100%" : "0%",
                      background: "var(--color-primary)",
                    }}
                  />
                </Link>
              );
            })}
            <Link href="/book" className="btn-primary ml-4" style={{ padding: "11px 28px" }}>
              Book Now
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 transition-colors duration-300"
            style={{ color: scrolled ? "var(--color-dark)" : "#FDFAF6" }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className="fixed inset-0 z-50 transition-all duration-500 flex flex-col"
        style={{
          background: "var(--color-dark)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <div className="flex items-center justify-between px-6 h-20">
          <Link href="/" className="flex items-center gap-3">
            <LotusDecoration size={28} color="var(--color-primary)" />
            <div>
              <div
                className="font-heading font-light leading-none tracking-widest"
                style={{ fontSize: "18px", color: "#FDFAF6", letterSpacing: "0.18em" }}
              >
                LILLY KAI
              </div>
              <div
                className="section-label"
                style={{ fontSize: "8px", color: "rgba(253,250,246,0.5)", letterSpacing: "0.22em" }}
              >
                WELLNESS CENTER
              </div>
            </div>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center flex-1 gap-8 pb-20">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading font-light text-white/80 hover:text-white transition-colors duration-300"
              style={{ fontSize: "36px", letterSpacing: "0.04em" }}
            >
              {link.label}
              {link.badge && (
                <span
                  className="ml-3 text-white rounded-sm px-2 py-1 align-middle"
                  style={{
                    fontSize: "10px",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    background: "var(--color-secondary)",
                  }}
                >
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          <Link
            href="/book"
            className="mt-6 btn-primary"
            style={{ fontSize: "14px", padding: "16px 48px" }}
          >
            Book Now
          </Link>
        </nav>

        <div
          className="text-center pb-8 section-label"
          style={{ color: "rgba(253,250,246,0.3)", fontSize: "10px" }}
        >
          KOH PHANGAN · THAILAND
        </div>
      </div>
    </>
  );
}
