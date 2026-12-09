import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.webp";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";

const productLinks = [
  { key: "ppRope", to: "/products/pp-rope" },
  { key: "hdpeRope", to: "/products/hdpe-rope" },
  { key: "greenNet", to: "/products/green-net" },
];

const quickLinks = [
  { labelKey: "nav.home", to: "/" },
  { labelKey: "footer.aboutUs", to: "/about" },
  { labelKey: "nav.applications", to: "/applications" },
  { labelKey: "nav.gallery", to: "/gallery" },
  { labelKey: "footer.qualityPackaging", to: "/quality" },
  { labelKey: "nav.infrastructure", to: "/infrastructure" },
  { labelKey: "nav.export", to: "/export" },
  { labelKey: "nav.blog", to: "/blog" },
  { labelKey: "nav.contact", to: "/contact" },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Dwitron Global" className="h-20 w-auto" />
              <div className="leading-tight">
                <span className="font-display font-bold text-lg tracking-tight">DWITRON</span>
                <span className="block text-[10px] tracking-[0.25em] opacity-70 font-medium -mt-0.5">GLOBAL</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-4">
              {t("footer.tagline")}
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => { e.preventDefault(); openWhatsApp(); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[hsl(142,70%,40%)] text-sm font-semibold hover:bg-[hsl(142,70%,35%)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> {t("footer.whatsappUs")}
            </a>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-accent">{t("footer.products")}</h4>
            <ul className="space-y-2">
              {productLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all">{t(`products.${l.key}.title`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-accent">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all">{t(l.labelKey)}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-accent">{t("footer.contact")}</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>B-9/1, Relief Estate, B/h Ekta Hotel, Sarkhej Bavla Road, Sarkhej, Ahmedabad – 382210, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <div>
                  <a href="tel:+919664959456" className="hover:opacity-100">+91 96649 59456</a>
                  <br />
                  <a href="tel:+919727409160" className="hover:opacity-100">+91 97274 09160</a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:info@dwitronglobal.com" className="hover:opacity-100">info@dwitronglobal.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:dwitronglobal@gmail.com" className="hover:opacity-100">dwitronglobal@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm opacity-60">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
        <div className="m-2 text-center text-sm opacity-60">
          Powered by <a href="https://ephoenixsolutions.com/" target="_blank" rel="noopener noreferrer" className="hover:text-accent text-gray-100 font-semibold">ePhoenix</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
