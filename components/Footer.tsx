import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Globe, MapPin } from "lucide-react";

const expertises = [
  "Travaux préparatoires",
  "Construction & bâtiment",
  "Génie civil & VRD",
  "Courant fort / courant faible",
  "Data centers & IT",
  "Sécurité incendie & sûreté",
  "CVC & froid industriel",
  "Énergies renouvelables",
  "Facility Management",
];

const pages = [
  { label: "FIBRONIQ (À propos)", href: "/a-propos" },
  { label: "Nos Pôles", href: "/nos-poles" },
  { label: "FIBRONIQ Contracting", href: "/contracting" },
  { label: "FIBRONIQ Technical Solutions", href: "/technical-solutions" },
  { label: "Expertises", href: "/expertises" },
  { label: "Méthodologie", href: "/methodologie" },
  { label: "Engagements", href: "/engagements" },
  { label: "Références", href: "/references" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <Image
                src="/logo.svg"
                alt="FIBRONIQ"
                width={150}
                height={52}
                className="h-12 w-auto brightness-0 invert mb-5"
              />
            </Link>
            <p className="text-sm text-blue-200 leading-relaxed mb-5">
              Entreprise marocaine intégrée, spécialisée dans le contracting,
              les technical solutions et la maintenance. Vos ambitions, livrées
              avec excellence.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+212661303305"
                className="flex items-center gap-2 text-sm text-blue-200 hover:text-brand-cyan transition-colors"
              >
                <Phone size={14} className="text-brand-cyan flex-shrink-0" />
                +212 6 61 303 305
              </a>
              <a
                href="mailto:fibroniq@gmail.com"
                className="flex items-center gap-2 text-sm text-blue-200 hover:text-brand-cyan transition-colors"
              >
                <Mail size={14} className="text-brand-cyan flex-shrink-0" />
                fibroniq@gmail.com
              </a>
              <span className="flex items-center gap-2 text-sm text-blue-200">
                <Globe size={14} className="text-brand-cyan flex-shrink-0" />
                fibroniq.net
              </span>
              <span className="flex items-center gap-2 text-sm text-blue-200">
                <MapPin size={14} className="text-brand-cyan flex-shrink-0" />
                Marrakech, Maroc
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-cyan mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertises */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-cyan mb-5">
              Expertises
            </h3>
            <ul className="space-y-2.5">
              {expertises.map((e) => (
                <li key={e}>
                  <Link
                    href="/expertises"
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {e}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-cyan mb-5">
              Un projet ?
            </h3>
            <p className="text-sm text-blue-200 leading-relaxed mb-5">
              Décrivez-nous votre besoin. Notre équipe revient vers vous avec
              des réponses concrètes.
            </p>
            <Link
              href="/contact"
              className="btn-primary text-sm inline-flex"
            >
              Demander une étude
            </Link>
            <div className="mt-6 pt-6 border-t border-blue-800">
              <p className="text-xs text-blue-300 mb-1">FIBRONIQ S.A.R.L A.U</p>
              <p className="text-xs text-blue-300">Capital social : 1 500 000 MAD</p>
              <p className="text-xs text-blue-300 mt-1">Fondée en 2018</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-blue-400">
            © {new Date().getFullYear()} FIBRONIQ S.A.R.L A.U — Tous droits réservés
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/mentions-legales"
              className="text-xs text-blue-400 hover:text-white transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="text-xs text-blue-400 hover:text-white transition-colors"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
