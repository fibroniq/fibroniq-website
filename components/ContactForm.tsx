"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Paperclip } from "lucide-react";

const projectTypes = [
  "Construction neuve",
  "Réhabilitation / rénovation",
  "Infrastructure électrique",
  "Data center / IT",
  "Sécurité incendie & sûreté",
  "CVC & froid industriel",
  "Énergie solaire",
  "Maintenance",
  "Projet intégré multi-lots",
  "Autre",
];

const progressLevels = [
  "Idée / réflexion initiale",
  "Étude de faisabilité",
  "Appel d'offres / consultation",
  "Cahier des charges défini",
  "Démarrage imminent",
];

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fileName, setFileName] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          phone: data.get("phone"),
          email: data.get("email"),
          city: data.get("city"),
          projectType: data.get("projectType"),
          progress: data.get("progress"),
          message: data.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
        setFileName("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white border border-surface-border rounded-sm p-10 text-center">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-brand-navy mb-2">
          Merci ! Votre demande est bien arrivée.
        </h3>
        <p className="text-text-secondary">
          Notre équipe vous recontacte rapidement.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-navy mt-6 text-sm"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-surface-border rounded-sm p-6 md:p-8">
      <h2 className="text-xl font-bold text-brand-navy mb-2">
        Demander une étude
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        Décrivez votre projet, nous revenons vers vous avec des réponses concrètes.
      </p>

      {status === "error" && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-sm p-3 mb-5 text-sm text-red-700">
          <AlertCircle size={16} />
          Oups, l'envoi a échoué. Vérifiez les informations ou contactez-nous
          directement par téléphone.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Nom complet <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Prénom Nom"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Société / Organisme
            </label>
            <input
              name="company"
              type="text"
              placeholder="Nom de l'entreprise"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Téléphone <span className="text-red-500">*</span>
            </label>
            <input
              name="phone"
              type="tel"
              required
              placeholder="+212 6 XX XX XX XX"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="vous@exemple.com"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Ville
          </label>
          <input
            name="city"
            type="text"
            placeholder="Ville du projet"
            className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Type de projet
            </label>
            <select
              name="projectType"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors bg-white"
            >
              <option value="">Sélectionner...</option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Niveau d'avancement
            </label>
            <select
              name="progress"
              className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors bg-white"
            >
              <option value="">Sélectionner...</option>
              {progressLevels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Description du projet <span className="text-red-500">*</span>
          </label>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Décrivez votre projet, vos besoins et vos contraintes..."
            className="w-full border border-surface-border rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Pièce jointe (optionnel)
          </label>
          <label className="flex items-center gap-2 cursor-pointer w-full border border-dashed border-surface-border rounded-sm px-3 py-2.5 text-sm text-text-secondary hover:border-brand-cyan transition-colors">
            <Paperclip size={14} className="text-brand-cyan" />
            <span>{fileName || "Plan, cahier des charges, appel d'offres..."}</span>
            <input
              type="file"
              name="attachment"
              className="sr-only"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            />
          </label>
          <p className="text-xs text-text-muted mt-1">
            Formats acceptés : PDF, Word, Excel, images — max. 10 Mo
          </p>
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            required
            className="mt-0.5 accent-brand-cyan"
          />
          <label htmlFor="consent" className="text-xs text-text-secondary leading-relaxed">
            J'accepte que FIBRONIQ traite mes données personnelles pour traiter ma
            demande. Ces informations restent confidentielles et ne seront pas
            communiquées à des tiers.{" "}
            <a href="/confidentialite" className="text-brand-navy underline">
              Politique de confidentialité
            </a>
          </label>
        </div>

        {/* Honeypot anti-spam */}
        <input type="text" name="_honey" className="sr-only" tabIndex={-1} />

        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Envoi en cours...
            </>
          ) : (
            <>
              <Send size={16} />
              Envoyer ma demande
            </>
          )}
        </button>

        <p className="text-xs text-text-muted text-center">
          Vos informations restent confidentielles et ne servent qu'à traiter votre
          demande.
        </p>
      </form>
    </div>
  );
}
