import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Zap } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Nos Pôles — FIBRONIQ Contracting & Technical Solutions",
  description:
    "FIBRONIQ réunit deux pôles complémentaires : Contracting et Technical Solutions. Une organisation intégrée pour couvrir tout le cycle projet sans rupture.",
};

export default function NosPolesPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Notre organisation
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Deux pôles complémentaires.{" "}
            <span className="text-brand-cyan">Aucune interface oubliée.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            FIBRONIQ réunit le Contracting et les Technical Solutions pour couvrir
            l'intégralité du cycle projet — et vous éviter les zones grises entre
            construction et technique.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-surface-border rounded-sm p-8 mb-16">
            <SectionHeader
              label="L'avantage de l'intégration"
              title="Quand la construction et la technique avancent ensemble."
              subtitle="Quand la construction et la technique sont pilotées séparément, les interfaces deviennent des sources de retard et de surcoût. En réunissant les deux pôles, FIBRONIQ anticipe les contraintes, fluidifie la coordination et améliore la qualité globale de livraison — tout en maîtrisant mieux les coûts et les délais."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-brand-navy rounded-sm p-6 sm:p-8 lg:p-10 hover:shadow-xl transition-shadow">
              <Building2 size={36} className="text-brand-cyan mb-5 sm:mb-6" />
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">FIBRONIQ Contracting</h2>
              <p className="text-brand-cyan text-sm font-semibold mb-4">
                Construire avec précision, livrer avec excellence.
              </p>
              <p className="text-blue-200 leading-relaxed mb-6">
                Travaux préparatoires, bâtiment, génie civil, VRD, fondations, gros
                œuvre, second œuvre et finitions. Le socle opérationnel des projets
                qui exigent rigueur, maîtrise du terrain et qualité d'exécution.
              </p>
              <ul className="space-y-2 mb-8">
                {["Travaux préparatoires", "Construction & bâtiment", "Génie civil & VRD", "Finitions haut de gamme"].map(
                  (item) => (
                    <li key={item} className="text-sm text-blue-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <Link href="/contracting" className="btn-primary">
                Découvrir le pôle Contracting
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-brand-navy border-2 border-brand-cyan rounded-sm p-6 sm:p-8 lg:p-10 hover:shadow-xl transition-shadow">
              <Zap size={36} className="text-brand-cyan mb-5 sm:mb-6" />
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">FIBRONIQ Technical Solutions</h2>
              <p className="text-brand-cyan text-sm font-semibold mb-4">
                L'ingénierie technique au service de la performance.
              </p>
              <p className="text-blue-200 leading-relaxed mb-6">
                Étude, intégration et maintenance des systèmes techniques complexes :
                électricité, data centers, sécurité, sûreté, CVC, fluides, énergies
                renouvelables, environnements critiques et facility management.
              </p>
              <ul className="space-y-2 mb-8">
                {["Courant fort & courant faible", "Data centers & IT", "Sécurité incendie & sûreté", "CVC, énergie, maintenance"].map(
                  (item) => (
                    <li key={item} className="text-sm text-blue-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <Link href="/technical-solutions" className="btn-primary">
                Découvrir Technical Solutions
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan text-sm font-semibold tracking-widest uppercase mb-4">
            Un projet intégré ?
          </p>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">
            Confiez-nous l'ensemble de votre projet.
          </h2>
          <p className="text-text-secondary mb-8">
            Les deux pôles peuvent intervenir ensemble sur votre projet pour une
            coordination optimale et une livraison sans rupture.
          </p>
          <Link href="/contact" className="btn-primary">
            Demander une étude
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
