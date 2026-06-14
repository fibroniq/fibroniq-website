import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — FIBRONIQ",
};

export default function MentionsLegalesPage() {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-navy mb-8">Mentions légales</h1>

        <div className="prose prose-sm max-w-none text-text-secondary space-y-6">
          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Éditeur du site</h2>
            <p>
              FIBRONIQ S.A.R.L A.U<br />
              Capital social : 1 500 000 MAD<br />
              Siège social : Marrakech, Maroc<br />
              Téléphone : +212 6 61 303 305<br />
              Email : fibroniq@gmail.com<br />
              Site web : fibroniq.net
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Directeur de la publication</h2>
            <p>FIBRONIQ S.A.R.L A.U — Direction générale</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Hébergement</h2>
            <p>
              Le site fibroniq.net est hébergé par un prestataire d'hébergement
              sécurisé. Les coordonnées de l'hébergeur seront communiquées sur
              demande conformément à la réglementation en vigueur.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Propriété intellectuelle</h2>
            <p>
              L'ensemble des contenus présents sur le site (textes, images, logos,
              graphismes) sont la propriété exclusive de FIBRONIQ S.A.R.L A.U ou de
              leurs auteurs respectifs. Toute reproduction, représentation,
              modification ou exploitation sans autorisation préalable est interdite.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Limitation de responsabilité</h2>
            <p>
              FIBRONIQ s'efforce de maintenir les informations publiées sur ce site à
              jour et exactes. Toutefois, FIBRONIQ ne peut garantir l'exactitude,
              l'exhaustivité ou la mise à jour de toutes les informations diffusées.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Droit applicable</h2>
            <p>
              Le présent site et ses mentions légales sont soumis au droit marocain.
              Tout litige relatif à l'utilisation du site sera soumis à la
              compétence des tribunaux compétents de Marrakech, Maroc.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
