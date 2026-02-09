import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES } from "@/lib/siteConfig";

import servizio1Img from "@/assets/servizio1.jpg";
import servizio2Img from "@/assets/servizio2.jpg";
import servizio3Img from "@/assets/servizio3.jpg";
import servizio4Img from "@/assets/servizio4.jpg";
import servizio5Img from "@/assets/servizio5.jpg";
import servizio6Img from "@/assets/servizio6.jpg";

const serviceImages: Record<string, string> = {
  servizio1: servizio1Img,
  servizio2: servizio2Img,
  servizio3: servizio3Img,
  servizio4: servizio4Img,
  servizio5: servizio5Img,
  servizio6: servizio6Img,
};

const Servizi = () => {
  return (
    <>
      <section className="bg-primary section-padding">
        <div className="container-narrow text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">Milano Medica</p>
          <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">I nostri servizi</h1>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Un'offerta completa di prestazioni mediche per prenderci cura della tua salute a 360 gradi.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="space-y-16">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.id}>
                <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  <div className={`overflow-hidden rounded-lg shadow-md ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <img
                      src={serviceImages[s.imageKey]}
                      alt={`${s.title} – servizio medico presso Milano Medica`}
                      className="h-full w-full object-cover aspect-[4/3]"
                      loading="lazy"
                    />
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="mb-4 text-2xl font-bold md:text-3xl">{s.title}</h2>
                    <p className="leading-relaxed text-muted-foreground">{s.description}</p>
                    <Link
                      to="/contatti"
                      className="mt-6 inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow transition-all hover:shadow-md hover:brightness-110"
                    >
                      Prenota
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Servizi;
