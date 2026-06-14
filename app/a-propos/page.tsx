import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Heart, Zap } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "À propos de FIBRONIQ",
  description:
    "FIBRONIQ, entreprise marocaine intégrée fondée en 2018. Découvrez notre histoire, notre vision, notre mission et notre ADN.",
};

const adn = [
  {
    icon: Zap,
    title: "Ingénierie de pointe",
    desc: "Des solutions à la hauteur des exigences techniques des projets les plus complexes.",
  },
  {
    icon: Target,
    title: "Rigueur d'exécution",
    desc: "Une organisation structurée, un suivi précis, une attention constante au détail.",
  },
  {
    icon: ArrowRight,
    title: "Innovation durable",
    desc: "Des choix techniques pensés pour la performance et la longévité des installations.",
  },
  {
    icon: Heart,
    title: "Excellence opérationnelle",
    desc: "Une culture du résultat, de la qualité, de la sécurité et du respect des engagements.",
  },
];

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Qui sommes-nous
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Une signature d'excellence,{" "}
            <span className="text-brand-cyan">100 % marocaine.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Entreprise marocaine intégrée, FIBRONIQ transforme les ambitions de
            ses clients en réalisations durables, performantes et maîtrisées —
            avec une vision d'ensemble et une exigence opérationnelle de chaque
            instant.
          </p>
        </div>
      </section>

      {/* Histoire */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <SectionHeader label="Notre histoire" title="Fondée sur une conviction." />
              <p className="text-text-secondary leading-relaxed mt-6 mb-4">
                Fondée en 2018, FIBRONIQ est née d'une conviction simple : un
                projet complexe réussit quand toutes ses compétences avancent dans
                la même direction. Plutôt que d'empiler les prestataires, nous avons
                réuni sous un même toit le contracting, le génie civil, l'ingénierie
                technique, l'énergie, la sécurité, le CVC et la maintenance.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Depuis, nous accompagnons institutions, industriels, investisseurs,
                promoteurs et clients privés exigeants à chaque étape de leurs
                projets, partout au Maroc.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "2018", label: "Année de fondation" },
                { val: "S.A.R.L A.U", label: "Forme juridique" },
                { val: "1,5M MAD", label: "Capital social" },
                { val: "2 pôles", label: "Intégrés" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-surface border border-surface-border rounded-sm p-6"
                >
                  <p className="text-2xl font-black text-brand-navy mb-1">{s.val}</p>
                  <p className="text-sm text-text-secondary">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-surface-border rounded-sm p-8">
              <div className="w-12 h-12 rounded-sm bg-brand-navy flex items-center justify-center mb-5">
                <Eye size={22} className="text-brand-cyan" />
              </div>
              <h2 className="text-xl font-bold text-brand-navy mb-4">Notre vision</h2>
              <p className="text-text-secondary leading-relaxed">
                Devenir le partenaire de référence des projets exigeants au Maroc.
                Nous croyons qu'un ouvrage durable ne se résume pas à bien
                construire : il se joue dans la capacité à anticiper, coordonner,
                optimiser et livrer avec précision.
              </p>
            </div>
            <div className="bg-brand-navy rounded-sm p-8">
              <div className="w-12 h-12 rounded-sm bg-brand-cyan/20 flex items-center justify-center mb-5">
                <Target size={22} className="text-brand-cyan" />
              </div>
              <h2 className="text-xl font-bold text-white mb-4">Notre mission</h2>
              <p className="text-blue-200 leading-relaxed">
                Accompagner nos clients de l'analyse du besoin jusqu'à la livraison,
                en apportant des solutions fiables et taillées pour les réalités du
                terrain. Nous avançons avec une logique de résultat, en intégrant
                dès le départ les contraintes techniques, financières, réglementaires
                et environnementales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADN */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Notre ADN"
            title="Ce qui nous définit."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {adn.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border border-surface-border rounded-sm p-6 hover:shadow-md hover:border-brand-cyan transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-brand-cyan/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-brand-cyan" />
                </div>
                <h3 className="font-bold text-brand-navy mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moyens */}
      <section className="py-20 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <SectionHeader
              label="Moyens & organisation"
              title="Des équipes pluridisciplinaires à votre service."
              subtitle="FIBRONIQ s'appuie sur des équipes pluridisciplinaires hautement qualifiées — ingénieurs, conducteurs de travaux, techniciens spécialisés — encadrées par un management de projet rigoureux, des procédures HSE strictes et un parc matériel performant, adapté à chaque mission."
              centered
              light
            />
            <Link href="/contact" className="btn-primary mt-10 inline-flex">
              Échanger avec nos équipes
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
