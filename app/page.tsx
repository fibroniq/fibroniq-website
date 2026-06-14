import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Zap,
  Shield,
  Leaf,
  Users,
  TrendingUp,
  Award,
  ChevronRight,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "FIBRONIQ — Architects of Innovation | Contracting & Solutions Techniques au Maroc",
  description:
    "FIBRONIQ réunit le contracting et l'ingénierie technique au sein d'une même entreprise marocaine. Vos projets complexes, livrés par un seul partenaire.",
};

const expertises = [
  "Contracting & travaux préparatoires",
  "Construction & bâtiment",
  "Génie civil & VRD",
  "Courant fort / courant faible",
  "Data centers & IT",
  "Sécurité incendie & sûreté",
  "CVC & froid industriel",
  "Plomberie technique & fluides",
  "Énergies renouvelables",
  "Environnements critiques",
  "Facility Management & maintenance",
];

const methodSteps = [
  { num: "01", title: "Analyser", desc: "Comprendre le besoin, les contraintes du site et les objectifs." },
  { num: "02", title: "Concevoir", desc: "Optimiser les choix techniques pour la performance et le budget." },
  { num: "03", title: "Planifier", desc: "Organiser ressources, phasage et coordination des corps d'état." },
  { num: "04", title: "Exécuter", desc: "Piloter le terrain avec un suivi qualité et HSE rigoureux." },
  { num: "05", title: "Livrer", desc: "Réceptionner, documenter et accompagner dans la durée." },
];

const engagements = [
  { icon: Award, title: "Excellence qualité", desc: "Précision, méthode et contrôle continu sur chaque chantier." },
  { icon: Shield, title: "Sécurité absolue", desc: "Des procédures HSE strictes pour protéger les équipes et les sites." },
  { icon: TrendingUp, title: "Respect des délais", desc: "Planification rigoureuse et suivi régulier des échéances." },
  { icon: Zap, title: "Optimisation des coûts", desc: "Des solutions efficaces sans compromis sur la qualité." },
  { icon: Leaf, title: "Responsabilité environnementale", desc: "Solutions durables et réduction de l'empreinte des projets." },
];

const sectors = [
  "Institutionnel & administratif",
  "Santé & pharmaceutique",
  "Industrie & énergie",
  "Enseignement & recherche",
  "Retail & tertiaire",
  "Hôtellerie & luxe",
];

const stats = [
  { value: "2018", label: "Année de fondation" },
  { value: "2", label: "Pôles intégrés" },
  { value: "1,5M", label: "MAD de capital social" },
  { value: "6+", label: "Secteurs d'activité" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-navy pt-16">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(#00adee 1px, transparent 1px), linear-gradient(90deg, #00adee 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-brand-cyan/10 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-brand-cyan font-semibold text-xs sm:text-sm tracking-widest uppercase mb-5 sm:mb-6">
              ARCHITECTS OF INNOVATION
            </p>
            <h1 className="title-hero text-white mb-5 sm:mb-6">
              Vos projets les plus complexes,{" "}
              <span className="text-brand-cyan">livrés par un seul partenaire.</span>
            </h1>
            <p className="text-body text-blue-200 mb-8 sm:mb-10 max-w-2xl">
              FIBRONIQ réunit le contracting et l'ingénierie technique au sein
              d'une même entreprise marocaine. De la préparation du site aux
              installations les plus avancées, nous concevons, construisons et
              intégrons vos projets — avec une exigence absolue de qualité, de
              sécurité et de délais.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/contact" className="btn-primary text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 justify-center sm:justify-start">
                Demander une étude
                <ArrowRight size={18} />
              </Link>
              <Link href="/references" className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 justify-center sm:justify-start">
                Découvrir nos réalisations
              </Link>
            </div>
            <p className="text-blue-400 text-xs sm:text-sm mt-4">
              Réponse rapide • Sans engagement
            </p>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-surface-border">
            {stats.map((s) => (
              <div key={s.label} className="py-6 sm:py-8 px-4 sm:px-6 text-center">
                <p className="text-2xl sm:text-3xl font-bold text-brand-navy mb-1">{s.value}</p>
                <p className="text-xs sm:text-sm text-text-secondary">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY FIBRONIQ */}
      <section className="section-py bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <SectionHeader
                label="Pourquoi FIBRONIQ"
                title="Un seul interlocuteur, du premier coup de pioche à la mise en service."
                subtitle="Multiplier les intervenants, c'est multiplier les risques : retards, surcoûts, responsabilités diluées. FIBRONIQ change la donne en réunissant la construction et la technique sous une même direction de projet."
              />
              <Link href="/a-propos" className="btn-navy mt-6 sm:mt-8 inline-flex">
                En savoir plus sur FIBRONIQ
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "Un interlocuteur unique",
                  desc: "Un seul point de contact pilote tous les corps d'état et lots techniques. Plus de renvoi de responsabilité entre prestataires.",
                },
                {
                  title: "Une maîtrise de bout en bout",
                  desc: "De l'étude à la livraison : planification, exécution et contrôle réunis sous un même toit, pour des décisions plus rapides.",
                },
                {
                  title: "Une exigence de performance",
                  desc: "Des solutions conçues pour durer, optimiser les coûts et garantir la fiabilité des installations dans le temps.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-3 sm:gap-4 bg-white rounded-sm p-4 sm:p-5 border border-surface-border"
                >
                  <CheckCircle2 size={20} className="text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-1 text-sm sm:text-base">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TWO POLES */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Notre organisation"
            title="Deux pôles, une maîtrise totale du cycle projet."
            subtitle="FIBRONIQ structure son savoir-faire autour de deux pôles complémentaires. Ensemble, ils couvrent tout — sans rupture de chaîne, sans interface oubliée."
            centered
          />
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-10 sm:mt-12">
            {/* Contracting */}
            <div className="group relative overflow-hidden bg-brand-navy rounded-sm p-6 sm:p-8 hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-40 sm:w-48 h-40 sm:h-48 bg-brand-cyan/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <Building2 size={32} className="text-brand-cyan mb-4 sm:mb-5 relative" />
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">FIBRONIQ Contracting</h3>
              <p className="text-brand-cyan text-sm font-medium mb-3 sm:mb-4">
                Construire avec précision, livrer avec excellence.
              </p>
              <p className="text-blue-200 text-sm leading-relaxed mb-5 sm:mb-6">
                Bâtiment, génie civil, travaux préparatoires, gros œuvre, second
                œuvre et finitions haut de gamme. C'est le socle opérationnel de
                vos projets.
              </p>
              <Link
                href="/contracting"
                className="inline-flex items-center gap-2 text-brand-cyan text-sm font-semibold hover:gap-3 transition-all min-h-[44px]"
              >
                Découvrir Contracting <ChevronRight size={16} />
              </Link>
            </div>

            {/* Technical Solutions */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-brand-navy-dark to-brand-navy rounded-sm p-6 sm:p-8 border-2 border-brand-cyan hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-40 sm:w-48 h-40 sm:h-48 bg-brand-cyan/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <Zap size={32} className="text-brand-cyan mb-4 sm:mb-5 relative" />
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">FIBRONIQ Technical Solutions</h3>
              <p className="text-brand-cyan text-sm font-medium mb-3 sm:mb-4">
                L'ingénierie technique au service de la performance.
              </p>
              <p className="text-blue-200 text-sm leading-relaxed mb-5 sm:mb-6">
                Électricité, courant faible, data centers, sécurité incendie, CVC,
                énergie solaire, environnements critiques et maintenance.
                L'intelligence technique de vos ouvrages.
              </p>
              <Link
                href="/technical-solutions"
                className="inline-flex items-center gap-2 text-brand-cyan text-sm font-semibold hover:gap-3 transition-all min-h-[44px]"
              >
                Découvrir Technical Solutions <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISES */}
      <section className="section-py bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
            <SectionHeader
              label="Nos expertises"
              title="Toutes les compétences, sous un même toit."
            />
            <Link href="/expertises" className="btn-navy flex-shrink-0 self-start sm:self-auto">
              Voir toutes nos expertises
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {expertises.map((e) => (
              <div
                key={e}
                className="flex items-center gap-3 bg-white border border-surface-border rounded-sm px-4 sm:px-5 py-3.5 sm:py-4 hover:border-brand-cyan hover:shadow-sm transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-brand-cyan flex-shrink-0" />
                <span className="text-sm font-medium text-text-primary">{e}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="section-py bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Notre méthode"
            title="Une méthode éprouvée, des résultats maîtrisés."
            subtitle="Chaque projet suit une trajectoire claire, de l'analyse du besoin à la livraison. Aucune étape laissée au hasard."
            centered
            light
          />
          {/* Steps: 1col mobile → 2col tablet → 5col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mt-10 sm:mt-12">
            {methodSteps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < methodSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-brand-cyan/30 z-0" />
                )}
                <div className="relative z-10 bg-white/5 border border-white/10 rounded-sm p-4 sm:p-5 h-full hover:bg-white/10 transition-colors">
                  <p className="text-2xl sm:text-3xl font-black text-brand-cyan/40 mb-2 sm:mb-3">{step.num}</p>
                  <h4 className="font-bold text-white mb-1.5 sm:mb-2 text-sm sm:text-base">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10">
            <Link href="/methodologie" className="btn-primary">
              Découvrir notre méthodologie complète
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
            <SectionHeader
              label="Secteurs d'intervention"
              title="Des projets d'envergure, dans les secteurs les plus exigeants."
            />
            <Link href="/references" className="btn-navy flex-shrink-0 self-start sm:self-auto">
              Voir nos références
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {sectors.map((s) => (
              <div
                key={s}
                className="bg-surface border border-surface-border rounded-sm p-4 sm:p-5 text-center hover:border-brand-cyan hover:bg-white transition-all"
              >
                <p className="text-xs sm:text-sm font-medium text-brand-navy leading-snug">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="section-py bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Nos engagements"
            title="Qualité, sécurité, délais : nos engagements ne sont pas négociables."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mt-10 sm:mt-12">
            {engagements.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-surface-border rounded-sm p-5 sm:p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-cyan/10 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Icon size={20} className="text-brand-cyan" />
                </div>
                <h3 className="font-bold text-brand-navy text-sm mb-1.5 sm:mb-2">{title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10">
            <Link href="/engagements" className="btn-navy">
              Découvrir nos engagements
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-py bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(#00adee 1px, transparent 1px), linear-gradient(90deg, #00adee 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-xs sm:text-sm tracking-widest uppercase mb-4">
            Un projet en tête ?
          </p>
          <h2 className="title-section text-white mb-4">
            Parlons-en.
          </h2>
          <p className="text-body text-blue-200 mb-8 sm:mb-10">
            De l'étude à la livraison, nos équipes vous accompagnent avec une
            approche intégrée et orientée résultat. Décrivez-nous votre projet :
            nous revenons vers vous avec des réponses concrètes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 justify-center">
              Demander une étude
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+212661303305"
              className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 justify-center"
            >
              +212 6 61 303 305
            </a>
          </div>
          <p className="text-blue-400 text-xs sm:text-sm mt-4 sm:mt-5">
            Réponse rapide • Sans engagement
          </p>
        </div>
      </section>
    </>
  );
}
