import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Contatti = () => {
  return (
    <>
      <section className="bg-primary section-padding">
        <div className="container-narrow text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">Milano Medica</p>
          <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">Contatti</h1>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Siamo qui per te. Contattaci per informazioni o per prenotare una visita.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="mx-auto max-w-2xl">
            <ScrollReveal>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">Indirizzo</h3>
                  <p className="text-sm text-muted-foreground">{SITE_CONFIG.address}</p>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    Apri su Google Maps
                    <svg className="ml-1 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">Telefono</h3>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">Email</h3>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">Orari</h3>
                  <p className="text-sm text-muted-foreground">{SITE_CONFIG.hours}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contatti;
