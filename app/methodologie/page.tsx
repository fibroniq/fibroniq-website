import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Méthodologie — FIBRONIQ",
  description:
    "La méthode FIBRONIQ en 10 étapes : analyse, conception, planification, exécution, livraison et accompagnement post-projet.",
};

const steps = [
  {
    num: "01",
    title: "Analyse du besoin",
    desc: "Objectifs, contraintes du site, attentes, délais et priorités. Nous prenons le temps de comprendre votre projet dans sa globalité avant toute proposition.",
  },
  {
    num: "02",
    title: "Étude technique",
    desc: "Faisabilité, contraintes, risques et solutions envisageables. Notre équipe technique analyse les spécificités du site et des travaux envisagés.",
  },
  {
    num: "03",
    title: "Ingénierie de conception",
    desc: "Choix techniques structurés pour une réalisation maîtrisée. Nous concevons les solutions les plus adaptées à vos contraintes et objectifs.",
  },
  {
    num: "04",
    title: "Value engineering",
    desc: "Le meilleur équilibre entre performance, qualité, coûts et délais. Nous optimisons chaque décision pour maximiser la valeur de votre investissement.",
  },
  {
    num: "05",
    title: "Planification stratégique",
    desc: "Phasage précis, ressources et interfaces organisées. Un planning détaillé avec jalons clairs pour une exécution sans surprise.",
  },
  {
    num: "06",
    title: "Coordination des lots",
    desc: "Corps d'état et intervenants synchronisés. La gestion des interfaces entre les différents lots est au cœur de notre valeur ajoutée.",
  },
  {
    num: "07",
    title: "Exécution maîtrisée",
    desc: "Pilotage terrain, suivi et contrôle réguliers. Nos équipes assurent un encadrement rigoureux de chaque chantier, avec des reportings réguliers.",
  },
  {
    num: "08",
    title: "Contrôle qualité & HSE",
    desc: "Conformité technique et sécurité à chaque étape. Des procédures strictes pour garantir la qualité des réalisations et la sécurité des équipes.",
  },
  {
    num: "09",
    title: "Livraison",
    desc: "Vérifications, réception et documentation. Une livraison structurée avec tous les éléments de documentation pour une prise en main optimale.",
  },
  {
    num: "10",
    title: "Accompagnement post-projet",
    desc: "Maintenance, exploitation et optimisation continue. Notre relation ne s'arrête pas à la livraison : nous restons disponibles pour assurer la performance de vos installations.",
  },
];

export default function MethodologiePage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Notre méthode
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Un projet bien piloté commence{" "}
            <span className="text-brand-cyan">par une méthode solide.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Approche globale, structurée et orientée résultat : FIBRONIQ transforme
            vos ambitions en réalisations maîtrisées, étape après étape.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="De l'idée à la réalisation"
            title="10 étapes, aucune improvisation."
            centered
          />
          <div className="mt-12 space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="flex gap-4 sm:gap-6 bg-surface border border-surface-border rounded-sm p-4 sm:p-6 hover:border-brand-cyan hover:shadow-sm transition-all group"
              >
                <div className="flex-shrink-0">
                  <span className="text-3xl sm:text-4xl font-black text-brand-cyan/30 group-hover:text-brand-cyan/50 transition-colors">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy text-base sm:text-lg mb-1.5 sm:mb-2">{step.title}</h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan text-sm font-semibold tracking-widest uppercase mb-4">
            Prêt à démarrer ?
          </p>
          <h2 className="text-2xl font-bold text-white mb-4">
            Parlons de votre projet.
          </h2>
          <Link href="/contact" className="btn-primary inline-flex">
            Parler de votre projet
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
