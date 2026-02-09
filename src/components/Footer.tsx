import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container-narrow section-padding">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="11" y="4" width="6" height="20" rx="1.5" fill="currentColor" />
                <rect x="4" y="11" width="20" height="6" rx="1.5" fill="currentColor" />
              </svg>
              <span className="text-lg font-bold tracking-tight">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              {SITE_CONFIG.category}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-70">Contatti</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>{SITE_CONFIG.address}</li>
              <li>
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`} className="hover:opacity-100 transition-opacity">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:opacity-100 transition-opacity">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-70">Informazioni</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/cookie" className="hover:opacity-100 transition-opacity">Cookie Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-6 text-center text-xs opacity-60">
          <p>P.IVA: {SITE_CONFIG.piva}</p>
          <p className="mt-1">{SITE_CONFIG.fullName}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
