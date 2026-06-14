import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Shield, TrendingUp, Zap, Leaf } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Nos Engagements — FIBRONIQ",
  description:
    "Les engagements FIBRONIQ : excellence qualité, sécurité absolue, respect des délais, optimisation des coûts et responsabilité environnementale.",
};

const engagements = [
  {
    icon: Award,
    title: "Excellence qualité",
    desc: "Chaque projet est mené avec précision, contrôle et respect des normes nationales et internationales applicables. Notre culture qualité s'exprime dans chaque détail, de la conception à la livraison.",
  },
  {
    icon: Shield,
    title: "Sécurité absolue",
    desc: "La sécurité des équipes, des sites et des environnements prime. Nos procédures HSE encadrent chaque opération. Aucun compromis n'est acceptable sur ce point.",
  },
  {
    icon: TrendingUp,
    title: "Respect des délais",
    desc: "Planification et suivi rigoureux des plannings contractuels, avec anticipation des imprévus. Nous nous engageons sur des dates et nous les tenons.",
  },
  {
    icon: Zap,
    title: "Optimisation des coûts",
    desc: "Grâce à l'ingénierie de valeur, des solutions efficaces sans compromis sur la qualité ni la sécurité. Notre approche intégrée élimine les surcoûts liés aux interfaces entre prestataires.",
  },
  {
    icon: Leaf,
    title: "Responsabilité environnementale",
    desc: "Solutions durables, gestion maîtrisée des ressources et réduction de l'empreinte des projets. Nous intégrons la dimension environnementale dès la conception.",
  },
];

export default function EngagementsPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Nos engagements
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Des engagements concrets,{" "}
            <span className="text-brand-cyan">pas des promesses.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Qualité, sécurité, délais, optimisation et responsabilité
            environnementale : voilà ce qui guide chaque décision et chaque
            chantier FIBRONIQ.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Cinq engagements"
            title="Ce que vous pouvez exiger de FIBRONIQ."
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {engagements.slice(0, 3).map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border-t-4 border-brand-cyan bg-surface rounded-sm p-8 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center mb-5">
                  <Icon size={22} className="text-brand-cyan" />
                </div>
                <h2 className="text-xl font-bold text-brand-navy mb-3">{title}</h2>
                <p className="text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {engagements.slice(3).map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border-t-4 border-brand-cyan bg-surface rounded-sm p-8 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center mb-5">
                  <Icon size={22} className="text-brand-cyan" />
                </div>
                <h2 className="text-xl font-bold text-brand-navy mb-3">{title}</h2>
                <p className="text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan text-sm font-semibold tracking-widest uppercase mb-3">
            Contactez-nous
          </p>
          <h2 className="text-2xl font-bold text-white mb-4">
            Confiez-nous votre projet.
          </h2>
          <p className="text-blue-200 mb-8">
            Nos engagements s'appliquent à chaque projet, quelle que soit sa taille.
          </p>
          <Link href="/contact" className="btn-primary inline-flex">
            Nous contacter
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
