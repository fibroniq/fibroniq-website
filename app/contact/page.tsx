import type { Metadata } from "next";
import { Phone, Mail, Globe, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Demander une étude | FIBRONIQ",
  description:
    "Contactez FIBRONIQ pour demander une étude technique, un devis ou un audit. +212 6 61 303 305 — fibroniq@gmail.com — Marrakech, Maroc.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Contact
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Parlons de{" "}
            <span className="text-brand-cyan">votre projet.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Un projet de construction, d'infrastructure, d'intégration technique ou
            de maintenance ? Décrivez-nous votre besoin : notre équipe vous répond
            rapidement avec des éléments concrets.
          </p>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Coordonnées */}
            <div>
              <h2 className="text-xl font-bold text-brand-navy mb-6">Coordonnées</h2>
              <div className="space-y-4 mb-8">
                <a
                  href="tel:+212661303305"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-sm bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                    <Phone size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Téléphone</p>
                    <p className="font-semibold text-brand-navy group-hover:text-brand-cyan transition-colors">
                      +212 6 61 303 305
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:fibroniq@gmail.com"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-sm bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                    <Mail size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Email</p>
                    <p className="font-semibold text-brand-navy group-hover:text-brand-cyan transition-colors">
                      fibroniq@gmail.com
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-brand-cyan/10 flex items-center justify-center flex-shrink-0">
                    <Globe size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Web</p>
                    <p className="font-semibold text-brand-navy">fibroniq.net</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-brand-cyan/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Localisation</p>
                    <p className="font-semibold text-brand-navy">Marrakech, Maroc</p>
                  </div>
                </div>
              </div>

              <div className="bg-brand-navy rounded-sm p-5 mb-4">
                <p className="text-white font-semibold text-sm mb-1">FIBRONIQ S.A.R.L A.U</p>
                <p className="text-blue-300 text-xs">Capital social : 1 500 000 MAD</p>
                <p className="text-blue-300 text-xs">RC : Marrakech</p>
              </div>

              <a
                href="https://wa.me/212661303305?text=Bonjour%20FIBRONIQ%2C%20je%20souhaite%20des%20informations%20sur%20un%20projet."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-full justify-center bg-[#25D366] text-white font-semibold text-sm py-3 px-4 rounded-sm hover:bg-[#1da851] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contacter via WhatsApp
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
