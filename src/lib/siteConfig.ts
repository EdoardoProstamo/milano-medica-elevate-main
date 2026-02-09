const SITE_THEME = {
  palette: "Elegant Navy",
  heroStyle: "Hero con card sovrapposta",
  servicesPresentation: "Cards verticali con immagini",
  graphicElements: "Ombre soft e stile card",
  gradients: "Solo su hero",
  homepageOrder: "Hero → Servizi → Punti di forza → Recensioni → FAQ → Contatti"
};

export const SITE_CONFIG = {
  name: "MILANO MEDICA",
  fullName: "MILANO MEDICA – Centro Medico Polispecialistico",
  category: "Centro Medico Polispecialistico",
  address: "V. Filippo Turati, 29 – CAP DA INSERIRE Milano (MI), Italia",
  phone: "+39 02 3929 2900",
  email: "info@milanomedica.it",
  piva: "DA INSERIRE",
  hours: "DA INSERIRE",
  googleReviewsUrl: "DA INSERIRE",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Via+Filippo+Turati+29+Milano",
  reviewScore: "4.8",
  reviewCount: "350",
};

export const SERVICES = [
  {
    id: "visite-specialistiche",
    title: "Visite specialistiche",
    description: "Consulti medici con specialisti qualificati in diverse discipline, per una diagnosi accurata e un piano terapeutico personalizzato.",
    imageKey: "servizio1" as const,
  },
  {
    id: "diagnostica-controlli",
    title: "Diagnostica e controlli",
    description: "Esami strumentali e diagnostici di ultima generazione per monitorare la tua salute con precisione e tempestività.",
    imageKey: "servizio2" as const,
  },
  {
    id: "checkup-prevenzione",
    title: "Check-up e prevenzione",
    description: "Percorsi di prevenzione personalizzati per prenderti cura della tua salute in modo proattivo e consapevole.",
    imageKey: "servizio3" as const,
  },
  {
    id: "percorsi-cura",
    title: "Percorsi di cura e follow-up",
    description: "Programmi di cura continuativi con follow-up periodici per garantire i migliori risultati terapeutici nel tempo.",
    imageKey: "servizio4" as const,
  },
  {
    id: "servizi-infermieristici",
    title: "Servizi infermieristici",
    description: "Assistenza infermieristica professionale per prelievi, medicazioni, terapie e supporto clinico quotidiano.",
    imageKey: "servizio5" as const,
  },
  {
    id: "teleconsulto",
    title: "Teleconsulto e consulenze",
    description: "Consulenze mediche a distanza con i nostri specialisti, comodamente da casa, con la stessa qualità e attenzione.",
    imageKey: "servizio6" as const,
  },
];

export { SITE_THEME };
