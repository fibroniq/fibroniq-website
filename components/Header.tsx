"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "FIBRONIQ", href: "/a-propos" },
  {
    label: "Pôles",
    href: "/nos-poles",
    children: [
      { label: "FIBRONIQ Contracting", href: "/contracting" },
      { label: "FIBRONIQ Technical Solutions", href: "/technical-solutions" },
    ],
  },
  { label: "Expertises", href: "/expertises" },
  { label: "Méthodologie", href: "/methodologie" },
  { label: "Engagements", href: "/engagements" },
  { label: "Références", href: "/references" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-white/95 backdrop-blur py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="FIBRONIQ — Architects of Innovation"
              width={160}
              height={56}
              priority
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative group">
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-text-primary hover:text-brand-navy transition-colors"
                    onMouseEnter={() => setDropdown(true)}
                    onMouseLeave={() => setDropdown(false)}
                  >
                    {link.label}
                    <ChevronDown size={14} />
                  </button>
                  <div
                    className="absolute top-full left-0 mt-1 w-56 bg-white shadow-lg border border-surface-border rounded-sm overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                    onMouseEnter={() => setDropdown(true)}
                    onMouseLeave={() => setDropdown(false)}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-3 text-sm text-text-primary hover:bg-surface-muted hover:text-brand-navy font-medium transition-colors border-b border-surface-border last:border-0"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-text-primary hover:text-brand-navy transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+212661303305"
              className="text-sm font-medium text-brand-navy hover:text-brand-cyan transition-colors"
            >
              +212 6 61 303 305
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2.5">
              Demander une étude
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-brand-navy"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-surface-border shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block px-3 py-2.5 text-sm font-medium text-text-primary hover:text-brand-navy hover:bg-surface-muted rounded-sm transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block pl-6 pr-3 py-2 text-sm text-text-secondary hover:text-brand-navy hover:bg-surface-muted rounded-sm transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="pt-3 border-t border-surface-border space-y-2">
              <a
                href="tel:+212661303305"
                className="block px-3 py-2.5 text-sm font-semibold text-brand-navy"
              >
                +212 6 61 303 305
              </a>
              <Link
                href="/contact"
                className="btn-primary w-full justify-center text-sm"
                onClick={() => setOpen(false)}
              >
                Demander une étude
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
