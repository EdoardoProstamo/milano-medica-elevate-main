import { SITE_CONFIG } from "@/lib/siteConfig";

const Cookie = () => {
  return (
    <>
      <section className="bg-primary section-padding">
        <div className="container-narrow text-center">
          <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">Cookie Policy</h1>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="prose mx-auto max-w-2xl text-muted-foreground">
            <h2 className="text-xl font-semibold text-foreground">Cosa sono i cookie</h2>
            <p>I cookie sono piccoli file di testo che i siti visitati inviano al browser dell'utente, dove vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Cookie utilizzati da questo sito</h2>
            <p>Questo sito web non utilizza cookie di profilazione, cookie di terze parti, cookie analitici o cookie pubblicitari. Non vengono utilizzati strumenti di tracciamento di alcun tipo.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Cookie tecnici</h2>
            <p>Potrebbero essere utilizzati esclusivamente cookie tecnici strettamente necessari al funzionamento del sito. Questi cookie non richiedono il consenso dell'utente ai sensi della normativa vigente.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Gestione dei cookie</h2>
            <p>L'utente può gestire le preferenze relative ai cookie direttamente attraverso le impostazioni del proprio browser. La disabilitazione dei cookie tecnici potrebbe compromettere il corretto funzionamento del sito.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Contatti</h2>
            <p>Per qualsiasi domanda relativa alla presente Cookie Policy, è possibile scrivere a <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary">{SITE_CONFIG.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cookie;
