export default function Footer() {
  return (
    <footer className="mt-section bg-brand-anthracite px-page text-brand-white">
      <div className="mx-auto grid max-w-7xl gap-6 py-8 sm:grid-cols-2 sm:items-start">
        <div>
          <p className="text-lg font-bold">L&apos;Alternative Animale</p>
          <p className="mt-2 text-sm leading-relaxed">
            Éducation et accompagnement comportemental canin dans le Vallespir.
          </p>
        </div>

        <div className="space-y-2 text-sm leading-relaxed">
          <h2 className="text-base font-bold">Crédits et licences</h2>
          <p>
            Site réalisé par{" "}
            <a
              href="https://github.com/Sarafistole"
              className="rounded-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
            >
              Sarah Sanchez (Sarafistole)
            </a>
            .
          </p>
          <p>
            Typographie Quicksand : licence SIL Open Font License 1.1; son texte
            est fourni dans les sources du projet.
          </p>
          <p>
            Origine et droits d&apos;utilisation du logo et des pictogrammes à
            confirmer.
          </p>
          <p>Mentions légales et politique de confidentialité à compléter.</p>
        </div>
      </div>
    </footer>
  );
}
