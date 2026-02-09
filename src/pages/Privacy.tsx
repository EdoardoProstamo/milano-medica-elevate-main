import { SITE_CONFIG } from "@/lib/siteConfig";

const Privacy = () => {
  return (
    <>
      <section className="bg-primary section-padding">
        <div className="container-narrow text-center">
          <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">Privacy Policy</h1>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="prose mx-auto max-w-2xl text-muted-foreground">
            <h2 className="text-xl font-semibold text-foreground">Titolare del trattamento</h2>
            <p>{SITE_CONFIG.fullName}</p>
            <p>Sede: {SITE_CONFIG.address}</p>
            <p>Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary">{SITE_CONFIG.email}</a></p>
            <p>P.IVA: {SITE_CONFIG.piva}</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Tipologie di dati raccolti</h2>
            <p>Questo sito web non raccoglie dati personali degli utenti in modo automatico. Non sono presenti form di contatto, sistemi di tracciamento, cookie di profilazione o strumenti di analytics.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Finalità del trattamento</h2>
            <p>Eventuali dati personali comunicati volontariamente dall'utente tramite email o telefono saranno trattati esclusivamente per rispondere alle richieste ricevute e per la gestione degli appuntamenti.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Base giuridica</h2>
            <p>Il trattamento dei dati è basato sul consenso dell'interessato e/o sull'esecuzione di un contratto di cui l'interessato è parte.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Conservazione dei dati</h2>
            <p>I dati personali eventualmente raccolti saranno conservati per il tempo strettamente necessario alle finalità indicate e nel rispetto della normativa vigente.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Diritti dell'interessato</h2>
            <p>L'interessato ha diritto di accedere ai propri dati, richiederne la rettifica, la cancellazione, la limitazione del trattamento, nonché di opporsi al trattamento stesso, scrivendo all'indirizzo email del Titolare.</p>

            <h2 className="mt-8 text-xl font-semibold text-foreground">Modifiche alla presente informativa</h2>
            <p>Il Titolare si riserva il diritto di apportare modifiche alla presente informativa in qualunque momento.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
