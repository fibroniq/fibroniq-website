import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Expertises — FIBRONIQ",
  description:
    "Toutes les expertises FIBRONIQ : contracting, génie civil, courant fort/faible, data centers, sécurité, CVC, énergie renouvelable, maintenance et plus.",
};

const expertises = [
  {
    category: "FIBRONIQ Contracting",
    color: "brand-navy",
    items: [
      {
        title: "Travaux préparatoires",
        desc: "Démolition, déconstruction, terrassement, fouilles, nivellement et plateformes.",
      },
      {
        title: "Construction & bâtiment",
        desc: "Gros œuvre, second œuvre, finitions, aménagements et réhabilitation.",
      },
      {
        title: "Génie civil & VRD",
        desc: "Infrastructures, fondations, drainage, voiries et réseaux divers.",
      },
    ],
  },
  {
    category: "FIBRONIQ Technical Solutions",
    color: "brand-cyan",
    items: [
      {
        title: "Courant fort / courant faible",
        desc: "Installations électriques professionnelles, distribution, connectivité et systèmes intégrés.",
      },
      {
        title: "Data centers & IT",
        desc: "Salles informatiques, réseaux intelligents et environnements connectés.",
      },
      {
        title: "Sécurité incendie & sûreté",
        desc: "Détection, extinction, désenfumage, vidéosurveillance et contrôle d'accès.",
      },
      {
        title: "CVC & froid industriel",
        desc: "Climatisation, ventilation, chauffage, traitement d'air et froid technique.",
      },
      {
        title: "Plomberie technique & fluides",
        desc: "Réseaux de fluides, distribution et installations spécialisées.",
      },
      {
        title: "Énergies renouvelables",
        desc: "Solaire photovoltaïque, thermique et optimisation énergétique.",
      },
      {
        title: "Environnements critiques",
        desc: "Salles blanches, laboratoires, cuisines professionnelles et buanderies industrielles.",
      },
      {
        title: "Facility Management",
        desc: "Maintenance, exploitation et accompagnement post-projet.",
      },
    ],
  },
];

export default function ExpertisesPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Nos expertises
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Un seul partenaire pour{" "}
            <span className="text-brand-cyan">toutes vos expertises techniques.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            De la préparation du site aux systèmes les plus avancés, FIBRONIQ couvre
            l'ensemble des compétences nécessaires à la réussite de vos projets,
            avec performance, sécurité et durabilité.
          </p>
        </div>
      </section>

      {expertises.map((group) => (
        <section key={group.category} className="py-16 bg-white odd:bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-sm font-semibold tracking-widest uppercase text-brand-cyan mb-8">
              {group.category}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.items.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 bg-white border border-surface-border rounded-sm p-5 hover:border-brand-cyan hover:shadow-sm transition-all"
                >
                  <CheckCircle2 size={20} className="text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">{item.title}</h3>
                    <p className="text-sm text-text-secondary">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            label="Votre projet"
            title="Parlons de votre besoin."
            subtitle="Quelle que soit la nature de votre projet, nos équipes sont prêtes à vous accompagner. Décrivez-nous votre besoin."
            centered
            light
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
