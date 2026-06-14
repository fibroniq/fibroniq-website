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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 py-2" onClick={() => setOpen(false)}>
            <Image
              src="/logo.svg"
              alt="FIBRONIQ — Architects of Innovation"
              width={140}
              height={50}
              priority
              className="h-10 sm:h-11 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Navigation principale">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative group">
                  <button className="flex items-center gap-1 px-3 xl:px-4 py-2 text-sm font-medium text-text-primary hover:text-brand-navy transition-colors min-h-[44px]">
                    {link.label}
                    <ChevronDown size={13} className="transition-transform group-hover:rotate-180" />
                  </button>
                  {/* pt-2 creates an invisible bridge so the mouse doesn't leave the group when crossing the gap */}
                  <div className="absolute top-full left-0 pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 pointer-events-none group-hover:pointer-events-auto">
                    <div className="bg-white shadow-xl border border-surface-border rounded-sm overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center px-4 py-3.5 text-sm text-text-primary hover:bg-surface-muted hover:text-brand-navy font-medium transition-colors border-b border-surface-border last:border-0 min-h-[44px]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center px-3 xl:px-4 py-2 text-sm font-medium text-text-primary hover:text-brand-navy transition-colors min-h-[44px]"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <a
              href="tel:+212661303305"
              className="text-sm font-medium text-brand-navy hover:text-brand-cyan transition-colors whitespace-nowrap"
            >
              +212 6 61 303 305
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2.5 px-4 xl:px-5">
              Demander une étude
            </Link>
          </div>

          {/* Mobile: phone + hamburger */}
          <div className="flex lg:hidden items-center gap-1">
            <a
              href="tel:+212661303305"
              className="hidden sm:flex items-center min-h-[44px] min-w-[44px] px-2 text-sm font-semibold text-brand-navy"
              aria-label="Appeler FIBRONIQ"
            >
              +212 6 61 303 305
            </a>
            <button
              className="flex items-center justify-center min-h-[44px] min-w-[44px] text-brand-navy rounded-sm hover:bg-surface-muted transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — full screen overlay */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-16 bg-white z-40 overflow-y-auto transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav className="px-4 py-6 space-y-1 max-w-lg mx-auto" aria-label="Navigation mobile">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className="flex items-center min-h-[52px] px-4 py-3 text-base font-semibold text-text-primary hover:text-brand-navy hover:bg-surface-muted rounded-sm transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="flex items-center min-h-[48px] pl-8 pr-4 py-2.5 text-sm text-text-secondary hover:text-brand-navy hover:bg-surface-muted rounded-sm transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mr-3 flex-shrink-0" />
                  {child.label}
                </Link>
              ))}
            </div>
          ))}

          {/* Mobile CTAs */}
          <div className="pt-4 mt-4 border-t border-surface-border space-y-3">
            <a
              href="tel:+212661303305"
              className="flex sm:hidden items-center min-h-[52px] px-4 py-3 text-base font-semibold text-brand-navy"
            >
              +212 6 61 303 305
            </a>
            <Link
              href="/contact"
              className="btn-primary w-full justify-center text-base py-3.5"
              onClick={() => setOpen(false)}
            >
              Demander une étude
            </Link>
            <a
              href="https://wa.me/212661303305?text=Bonjour%20FIBRONIQ"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full min-h-[52px] bg-[#25D366] text-white font-semibold rounded-sm py-3"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
