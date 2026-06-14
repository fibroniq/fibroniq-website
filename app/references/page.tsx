import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Références — FIBRONIQ",
  description:
    "Les références FIBRONIQ : Palais de Justice Rabat, CHU Agadir, La Mamounia, Morocco Mall, UM6P, Jorf Lasfar et plus. Projets d'envergure au Maroc.",
};

const sectors = [
  {
    name: "Institutionnel & administratif",
    desc: "Infrastructures publiques, administrations et équipements stratégiques.",
    refs: ["Palais de Justice – Rabat"],
  },
  {
    name: "Santé & pharmaceutique",
    desc: "Hôpitaux et environnements exigeant fiabilité, hygiène et continuité.",
    refs: ["CHU Agadir", "Hôpital Charifa – Marrakech", "Hôpital Aicha – Safi"],
  },
  {
    name: "Industrie & énergie",
    desc: "Sites industriels et plateformes énergétiques à fortes contraintes techniques.",
    refs: ["Jorf Lasfar"],
  },
  {
    name: "Enseignement & recherche",
    desc: "Universités, laboratoires et centres spécialisés.",
    refs: ["UM6P – Benguerir", "ISPITS – Guelmim"],
  },
  {
    name: "Retail & tertiaire",
    desc: "Centres commerciaux, espaces professionnels et sites recevant du public.",
    refs: ["Morocco Mall – Marrakech", "Marjane Californie – Casablanca"],
  },
  {
    name: "Hôtellerie & luxe",
    desc: "Projets haut de gamme où qualité, finition et discrétion sont essentielles.",
    refs: [
      "Dar Al Phosphate",
      "La Mamounia",
      "Royal Park – Marrakech",
      "Dar Bouidar – Tahanaout",
    ],
  },
];

const poleFilters = ["Tous", "Contracting", "Technical Solutions", "Projet intégré"];
const sectorFilters = [
  "Tous",
  "Institutionnel",
  "Santé",
  "Industrie & énergie",
  "Enseignement",
  "Retail & tertiaire",
  "Hôtellerie & luxe",
];

export default function ReferencesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Nos références
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Là où l'exigence est la règle,{" "}
            <span className="text-brand-cyan">FIBRONIQ est à sa place.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Nous accompagnons des projets d'envergure dans des secteurs où la
            fiabilité, la qualité et la maîtrise technique font toute la différence.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-text-muted font-medium whitespace-nowrap">
              Par pôle :
            </span>
            {poleFilters.map((f) => (
              <button
                key={f}
                className={`text-xs font-medium px-3 py-1.5 rounded-sm border transition-colors ${
                  f === "Tous"
                    ? "bg-brand-navy text-white border-brand-navy"
                    : "border-surface-border text-text-secondary hover:border-brand-navy hover:text-brand-navy"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-text-muted font-medium whitespace-nowrap">
              Par secteur :
            </span>
            {sectorFilters.map((f) => (
              <button
                key={f}
                className={`text-xs font-medium px-3 py-1.5 rounded-sm border transition-colors ${
                  f === "Tous"
                    ? "bg-brand-cyan text-white border-brand-cyan"
                    : "border-surface-border text-text-secondary hover:border-brand-cyan hover:text-brand-cyan"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors with named references */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((s) => (
              <div
                key={s.name}
                className="bg-white border border-surface-border rounded-sm overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div className="h-1 bg-brand-cyan" />
                <div className="p-6">
                  <h2 className="font-bold text-brand-navy text-base mb-1">
                    {s.name}
                  </h2>
                  <p className="text-xs text-text-secondary mb-5 leading-relaxed">
                    {s.desc}
                  </p>
                  <ul className="space-y-2">
                    {s.refs.map((ref) => (
                      <li
                        key={ref}
                        className="flex items-center gap-2 bg-surface rounded-sm px-3 py-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0" />
                        <span className="text-sm font-medium text-text-primary">
                          {ref}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            label="Votre projet"
            title="Rejoignez nos clients exigeants."
            subtitle="Décrivez-nous votre projet et découvrez comment FIBRONIQ peut vous accompagner vers une réalisation réussie."
            centered
          />
          <Link href="/contact" className="btn-primary mt-8 inline-flex">
            Demander une étude
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
