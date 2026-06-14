import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "FIBRONIQ Contracting — Construction & Génie Civil au Maroc",
  description:
    "FIBRONIQ Contracting : travaux préparatoires, construction, génie civil, VRD et finitions haut de gamme au Maroc. Excellence d'exécution et respect des délais.",
};

const services = [
  {
    title: "Travaux préparatoires",
    desc: "Préparer le site dans les meilleures conditions, avant toute construction.",
    items: [
      "Démolition totale ou partielle",
      "Déconstruction sélective",
      "Terrassement (déblais, remblais, fouilles)",
      "Nivellement et préparation de plateformes",
    ],
  },
  {
    title: "Construction & bâtiment",
    desc: "Du gros œuvre aux finitions, avec une exigence constante de qualité et de durabilité.",
    items: [
      "Gros œuvre",
      "Second œuvre",
      "Finitions haut de gamme",
      "Aménagements techniques",
      "Réhabilitation et adaptation d'espaces professionnels",
    ],
  },
  {
    title: "Génie civil & infrastructures",
    desc: "Des solutions robustes, durables et coordonnées aux contraintes du terrain.",
    items: [
      "VRD — voiries et réseaux divers",
      "Fondations spéciales",
      "Drainage",
      "Plateformes techniques et aménagements extérieurs",
    ],
  },
];

const commitments = [
  { title: "Qualité d'exécution", desc: "Précision, méthode et contrôle continu sur chaque chantier." },
  { title: "Respect des délais", desc: "Planification rigoureuse et suivi régulier des échéances." },
  { title: "Conformité HSE", desc: "Des procédures strictes pour protéger les équipes et les sites." },
  { title: "Optimisation technique et financière", desc: "Des solutions calibrées sur vos contraintes et vos objectifs." },
];

export default function ContractingPage() {
  return (
    <>
      <section className="bg-brand-navy pt-24 sm:pt-32 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-cyan text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            FIBRONIQ Contracting
          </p>
          <h1 className="title-hero text-white mb-5 sm:mb-6 max-w-2xl">
            Construire avec précision,{" "}
            <span className="text-brand-cyan">livrer avec excellence.</span>
          </h1>
          <p className="text-blue-200 text-body max-w-2xl leading-relaxed">
            Le pôle Contracting incarne l'excellence opérationnelle de FIBRONIQ :
            bâtiment, génie civil, travaux préparatoires, infrastructures et
            finitions haut de gamme.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-text-secondary leading-relaxed max-w-3xl mb-16">
            FIBRONIQ Contracting intervient sur les phases clés de vos projets —
            préparation, construction, aménagement, livraison — avec une exécution
            rigoureuse, conforme aux délais contractuels et aux standards HSE. Nous
            accompagnons les projets publics, industriels, tertiaires, hôteliers,
            résidentiels et privés qui réclament un niveau d'exécution élevé.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-surface-border rounded-sm p-6 hover:shadow-md hover:border-brand-cyan transition-all"
              >
                <div className="w-1 h-8 bg-brand-cyan rounded-full mb-4" />
                <h2 className="text-lg font-bold text-brand-navy mb-2">{s.title}</h2>
                <p className="text-sm text-text-secondary mb-4">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-primary">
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

      <section className="py-20 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Nos engagements Contracting"
            title="L'excellence à chaque étape."
            centered
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {commitments.map((c) => (
              <div key={c.title} className="bg-white/5 border border-white/10 rounded-sm p-6">
                <h3 className="font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-blue-200">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary">
              Demander une étude Contracting
              <ArrowRight size={16} />
            </Link>
            <p className="text-blue-400 text-sm mt-3">
              Décrivez votre projet, nous évaluons sa faisabilité.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
