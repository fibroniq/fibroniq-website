import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "FIBRONIQ Technical Solutions — Ingénierie Technique au Maroc",
  description:
    "FIBRONIQ Technical Solutions : courant fort/faible, data centers, sécurité incendie, CVC, énergie solaire, maintenance. Ingénierie technique intégrée au Maroc.",
};

const domains = [
  {
    title: "Infrastructures électriques & connectivité",
    items: [
      "Courant fort & courant faible",
      "Data centers & salles informatiques",
      "Réseaux intelligents & infrastructures IT",
      "Distribution électrique",
    ],
  },
  {
    title: "Sécurité & sûreté",
    items: [
      "Détection et extinction incendie",
      "Sprinklage & désenfumage",
      "Vidéosurveillance intelligente",
      "Contrôle d'accès & systèmes intégrés",
    ],
  },
  {
    title: "Génie climatique & fluides",
    items: [
      "Climatisation, ventilation, chauffage (CVC)",
      "Froid industriel",
      "Traitement d'air",
      "Plomberie technique & réseaux de fluides",
    ],
  },
  {
    title: "Énergies renouvelables",
    items: [
      "Solaire photovoltaïque on-grid / off-grid",
      "Solaire thermique",
      "Optimisation et performance énergétique",
    ],
  },
  {
    title: "Environnements critiques & spécialisés",
    items: [
      "Salles blanches & laboratoires",
      "Cuisines professionnelles",
      "Buanderies industrielles",
      "Espaces techniques spécialisés",
    ],
  },
  {
    title: "Exploitation & maintenance",
    items: [
      "Maintenance multi-technique & multi-services",
      "Facility Management",
      "Solutions clé en main & optimisation continue",
    ],
  },
];

const values = [
  { title: "Intégration complète des lots", desc: "Une vision d'ensemble pour coordonner systèmes et interfaces." },
  { title: "Coordination avec le Contracting", desc: "Construction et technique synchronisées, sans zone grise." },
  { title: "Performance énergétique", desc: "Des solutions qui réduisent durablement les consommations." },
  { title: "Fiabilité dans le temps", desc: "Des installations conçues pour durer et rester disponibles." },
];

export default function TechnicalSolutionsPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            FIBRONIQ Technical Solutions
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            L'intelligence technique{" "}
            <span className="text-brand-cyan">de vos ouvrages.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Le pôle Technical Solutions conçoit, intègre et maintient les systèmes
            techniques complexes, avec une approche orientée performance, sécurité,
            durabilité et innovation.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-text-secondary leading-relaxed max-w-3xl mb-16">
            Quand un projet réclame une expertise pointue et une coordination serrée
            des lots, FIBRONIQ Technical Solutions prend le relais : électricité,
            connectivité, sécurité, CVC, fluides, énergies renouvelables,
            environnements critiques et maintenance multi-technique. Pour des
            installations fiables, performantes et durables.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((d) => (
              <div
                key={d.title}
                className="border border-surface-border rounded-sm p-6 hover:shadow-md hover:border-brand-cyan transition-all"
              >
                <div className="w-1 h-8 bg-brand-cyan rounded-full mb-4" />
                <h2 className="text-base font-bold text-brand-navy mb-3">{d.title}</h2>
                <ul className="space-y-2">
                  {d.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckCircle2 size={14} className="text-brand-cyan flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Notre valeur ajoutée technique"
            title="Pourquoi choisir FIBRONIQ Technical Solutions."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {values.map((v) => (
              <div key={v.title} className="bg-white border border-surface-border rounded-sm p-6 text-center hover:shadow-md transition-all">
                <h3 className="font-bold text-brand-navy mb-2">{v.title}</h3>
                <p className="text-sm text-text-secondary">{v.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary">
              Demander une étude technique
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
