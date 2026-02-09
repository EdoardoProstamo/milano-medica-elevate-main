import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG, SERVICES } from "@/lib/siteConfig";

import heroImg from "@/assets/hero.jpg";
import centroImg from "@/assets/centro.jpg";
import servizio1Img from "@/assets/servizio1.jpg";
import servizio2Img from "@/assets/servizio2.jpg";
import servizio3Img from "@/assets/servizio3.jpg";
import servizio4Img from "@/assets/servizio4.jpg";
import servizio5Img from "@/assets/servizio5.jpg";
import servizio6Img from "@/assets/servizio6.jpg";
import ctaImg from "@/assets/cta.jpg";
import dettaglioImg from "@/assets/dettaglio.jpg";

const serviceImages: Record<string, string> = {
  servizio1: servizio1Img,
  servizio2: servizio2Img,
  servizio3: servizio3Img,
  servizio4: servizio4Img,
  servizio5: servizio5Img,
  servizio6: servizio6Img,
};

const StarRating = () => (
  <div className="flex gap-1" aria-label={`Valutazione ${SITE_CONFIG.reviewScore} su 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="hsl(38 70% 52%)" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  return (
    <details className="group border-b border-border">
      <summary className="flex cursor-pointer items-center justify-between py-5 text-base font-medium text-foreground transition-colors hover:text-primary">
        {q}
        <svg
          className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
    </details>
  );
};

const Index = () => {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(215 60% 18%), hsl(215 45% 28%))" }}>
        <div className="absolute inset-0">
          <img src={heroImg} alt="Reception moderna del centro medico Milano Medica" className="h-full w-full object-cover opacity-20" />
        </div>
        <div className="container-narrow relative z-10 px-4 py-24 md:px-8 md:py-32 lg:px-16 lg:py-40">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">
              Centro Medico Polispecialistico a Milano
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
              La tua salute,<br />la nostra missione
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
              Un centro medico d'eccellenza nel cuore di Milano, dove tecnologia avanzata e competenza medica si uniscono per offrirti il miglior percorso di cura.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/servizi"
                className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
              >
                Scopri i servizi
              </Link>
              <Link
                to="/contatti"
                className="inline-flex items-center rounded-md border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur transition-all hover:bg-primary-foreground/20"
              >
                Contattaci
              </Link>
            </div>
          </div>

          {/* Hero card sovrapposta */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Qualità certificata" },
              { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", label: "Team specialistico" },
              { icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z", label: "Tecnologia avanzata" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-primary-foreground/10 p-5 text-center backdrop-blur">
                <svg className="mx-auto mb-2 h-7 w-7 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={item.icon} />
                </svg>
                <p className="text-sm font-medium text-primary-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVIZI ===== */}
      <section className="section-padding bg-background" id="servizi">
        <div className="container-narrow">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">I nostri servizi</p>
              <h2 className="text-3xl font-bold md:text-4xl">Le nostre specialità</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Un'offerta completa di servizi medici per rispondere a ogni esigenza di salute, dalla prevenzione alla cura.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 60}>
                <article className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={serviceImages[s.imageKey]}
                      alt={`Servizio di ${s.title.toLowerCase()} presso Milano Medica`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-10 text-center">
              <Link
                to="/servizi"
                className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow transition-all hover:shadow-lg hover:brightness-110"
              >
                Tutti i servizi
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== PUNTI DI FORZA ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Perché sceglierci</p>
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">Un centro pensato per il tuo benessere</h2>
                <ul className="space-y-5">
                  {[
                    { title: "Équipe medica qualificata", desc: "Specialisti con anni di esperienza e aggiornamento costante." },
                    { title: "Struttura moderna e accogliente", desc: "Ambienti confortevoli, tecnologie di ultima generazione." },
                    { title: "Approccio personalizzato", desc: "Ogni paziente è unico: percorsi di cura su misura." },
                    { title: "Posizione centrale a Milano", desc: "Facilmente raggiungibile con mezzi pubblici e privati." },
                  ].map((p) => (
                    <li key={p.title} className="flex gap-4">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary">
                        <svg className="h-3.5 w-3.5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{p.title}</h3>
                        <p className="text-sm text-muted-foreground">{p.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img src={dettaglioImg} alt="Dettaglio strumentazione medica di precisione" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== IL CENTRO ===== */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img src={centroImg} alt="Sala d'attesa elegante del centro medico Milano Medica" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Il nostro centro</p>
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">Eccellenza medica nel cuore di Milano</h2>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Milano Medica nasce con la missione di offrire un servizio sanitario di altissimo livello in un ambiente accogliente e moderno. Il nostro poliambulatorio riunisce specialisti di diverse discipline sotto un unico tetto, garantendo continuità e integrazione delle cure.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Ogni dettaglio del nostro centro è stato progettato per mettere al primo posto il comfort del paziente: dalla reception ai singoli ambulatori, la qualità dell'ambiente si riflette nella qualità delle prestazioni.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== RECENSIONI ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow">
          <ScrollReveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Recensioni</p>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Valutazioni dei pazienti</h2>
              <p className="mb-6 text-muted-foreground">
                La soddisfazione dei nostri pazienti è la misura più importante del nostro lavoro quotidiano.
              </p>
              <div className="flex justify-center mb-4">
                <StarRating />
              </div>
              <p className="text-xl font-bold text-foreground">
                Valutazione media: {SITE_CONFIG.reviewScore} su 5
              </p>
              <p className="text-sm text-muted-foreground">(su {SITE_CONFIG.reviewCount} recensioni)</p>
              <p className="mt-6 text-sm text-muted-foreground">
                Ci impegniamo ogni giorno per garantire cure di qualità e un'esperienza positiva per ogni paziente.
              </p>
              <a
                href={SITE_CONFIG.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all hover:shadow-md"
              >
                Consulta le recensioni su Google
                <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">FAQ</p>
              <h2 className="text-3xl font-bold md:text-4xl">Domande frequenti</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mx-auto max-w-2xl">
              <FAQItem q="Come posso prenotare una visita?" a="Può prenotare telefonicamente al numero +39 02 3929 2900 oppure inviando un'email a info@milanomedica.it. Il nostro staff sarà lieto di assisterla nella scelta dello specialista e dell'orario più adatto." />
              <FAQItem q="Quali specialità mediche sono disponibili?" a="Il nostro centro offre visite specialistiche in diverse discipline, diagnostica strumentale, check-up personalizzati, percorsi di cura e follow-up, servizi infermieristici e teleconsulto." />
              <FAQItem q="Il centro è convenzionato con assicurazioni sanitarie?" a="Collaboriamo con le principali compagnie assicurative e fondi sanitari. Per verificare la copertura specifica, vi invitiamo a contattarci direttamente." />
              <FAQItem q="Dove si trova il centro e come raggiungerlo?" a="Siamo in Via Filippo Turati 29 a Milano, facilmente raggiungibile con la metropolitana e i mezzi pubblici. Nelle vicinanze sono disponibili parcheggi." />
              <FAQItem q="È possibile effettuare consulenze a distanza?" a="Sì, offriamo un servizio di teleconsulto che permette di ricevere consulenze mediche specialistiche comodamente da casa, con la stessa attenzione e professionalità." />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={ctaImg} alt="Corridoio elegante del centro medico" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsla(215, 60%, 18%, 0.88), hsla(215, 45%, 28%, 0.88))" }} />
        </div>
        <div className="container-narrow relative z-10 section-padding">
          <ScrollReveal>
            <div className="mx-auto max-w-xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">Prenota la tua visita</h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                Contattaci per fissare un appuntamento o per qualsiasi informazione sui nostri servizi.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
                >
                  Chiama ora
                </a>
                <Link
                  to="/contatti"
                  className="inline-flex items-center rounded-md border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur transition-all hover:bg-primary-foreground/20"
                >
                  Contatti
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Index;
