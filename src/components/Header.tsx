import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import QuoteFormDialog from "./QuoteFormDialog";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "@/assets/logo.webp";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";

const productLinks = [
  { key: "ppRope", to: "/products/pp-rope" },
  { key: "hdpeRope", to: "/products/hdpe-rope" },
  { key: "greenNet", to: "/products/green-net" },
];

const navKeys = [
  { key: "home", to: "/" },
  { key: "about", to: "/about" },
  { key: "products", to: "/products", hasDropdown: true },
  { key: "applications", to: "/applications" },
  { key: "gallery", to: "/gallery" },
  { key: "quality", to: "/quality" },
  { key: "infrastructure", to: "/infrastructure" },
  { key: "export", to: "/export" },
  { key: "contact", to: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
        <div className="container flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Dwitron Global" className="h-16 md:h-20 w-auto" />
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5">
            {navKeys.map((l) => {
              const active = location.pathname === l.to || (l.to !== "/" && location.pathname.startsWith(l.to));
              if (l.hasDropdown) {
                return (
                  <div key={l.to} className="relative group">
                    <Link
                      to={l.to}
                      className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        active ? "text-accent bg-accent/10" : "text-foreground/70 hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {t(`nav.${l.key}`)} <ChevronDown className="w-3.5 h-3.5" />
                    </Link>
                    <div className="absolute left-0 top-full pt-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150">
                      <div className="bg-card border rounded-md premium-shadow py-2 min-w-[220px]">
                        {productLinks.map((p) => (
                          <Link
                            key={p.to}
                            to={p.to}
                            className="block px-4 py-2 text-sm text-foreground/80 hover:text-accent hover:bg-muted transition-colors"
                          >
                            {t(`products.${p.key}.title`)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? "text-accent bg-accent/10" : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {t(`nav.${l.key}`)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-2">
            <LanguageSwitcher />
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); openWhatsApp(); }}>
              <Button variant="whatsapp" size="sm">
                <MessageCircle className="w-4 h-4" /> {t("header.whatsapp")}
              </Button>
            </a>
            <Button variant="accent" size="sm" onClick={() => setQuoteOpen(true)}>
              {t("header.getQuote")}
            </Button>
          </div>

          <div className="flex xl:hidden items-center gap-1">
            <LanguageSwitcher />
            <button
              className="p-2 text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t bg-background max-h-[80vh] overflow-y-auto">
            <nav className="container py-4 flex flex-col gap-1">
              {navKeys.map((l) => (
                <div key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-md text-sm font-medium ${
                      location.pathname === l.to ? "text-accent bg-accent/10" : "text-foreground/70"
                    }`}
                  >
                    {t(`nav.${l.key}`)}
                  </Link>
                  {l.hasDropdown && (
                    <div className="pl-6 flex flex-col">
                      {productLinks.map((p) => (
                        <Link
                          key={p.to}
                          to={p.to}
                          onClick={() => setMobileOpen(false)}
                          className="px-4 py-2 text-sm text-foreground/60 hover:text-accent"
                        >
                          → {t(`products.${p.key}.title`)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex gap-2 mt-3 px-4">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); openWhatsApp(); }} className="flex-1">
                  <Button variant="whatsapp" size="sm" className="w-full">
                    <MessageCircle className="w-4 h-4" /> {t("header.whatsapp")}
                  </Button>
                </a>
                <Button variant="accent" size="sm" className="flex-1" onClick={() => { setQuoteOpen(true); setMobileOpen(false); }}>
                  {t("header.getQuote")}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
      <QuoteFormDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
};

export default Header;
