import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — FIBRONIQ",
};

export default function ConfidentialitePage() {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-navy mb-8">
          Politique de confidentialité
        </h1>

        <div className="text-text-secondary space-y-6 text-sm leading-relaxed">
          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">
              1. Responsable du traitement
            </h2>
            <p>
              FIBRONIQ S.A.R.L A.U, dont le siège est à Marrakech, Maroc, est
              responsable du traitement des données à caractère personnel collectées
              via ce site, conformément à la loi marocaine n° 09-08 relative à la
              protection des personnes physiques à l'égard du traitement des données
              à caractère personnel.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">
              2. Données collectées
            </h2>
            <p>
              Dans le cadre du formulaire de contact, nous collectons : nom complet,
              société/organisme, téléphone, email, ville, type de projet et message.
              Ces données sont nécessaires pour traiter votre demande.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">
              3. Finalité du traitement
            </h2>
            <p>
              Les données collectées sont utilisées exclusivement pour répondre à vos
              demandes de contact ou d'étude, et pour améliorer nos services. Elles
              ne sont pas utilisées à des fins commerciales non sollicitées.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">
              4. Durée de conservation
            </h2>
            <p>
              Les données sont conservées pendant une durée maximale de 3 ans à
              compter de leur collecte, sauf obligation légale contraire.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">
              5. Vos droits
            </h2>
            <p>
              Conformément à la loi n° 09-08, vous disposez d'un droit d'accès, de
              rectification, d'opposition et de suppression de vos données. Pour
              exercer ces droits, contactez-nous à : fibroniq@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">6. Cookies</h2>
            <p>
              Ce site utilise des cookies nécessaires à son bon fonctionnement et des
              cookies d'analyse d'audience (analytics). Vous pouvez configurer votre
              navigateur pour refuser les cookies non essentiels.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-brand-navy mb-2">7. Sécurité</h2>
            <p>
              FIBRONIQ met en œuvre les mesures techniques et organisationnelles
              appropriées pour protéger vos données contre tout accès non autorisé,
              divulgation, altération ou destruction.
            </p>
          </section>

          <p className="text-xs text-text-muted mt-8">
            Dernière mise à jour : juin 2026
          </p>
        </div>
      </div>
    </div>
  );
}
