import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { MessageCircle, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import ppRopeImg from "@/assets/products/pp-rope-mixed-set.webp";
import hdpeRopeImg from "@/assets/products/hdpe-rope-main.webp";
import greenNetImg from "@/assets/products/green-net-farm.webp";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";

const slides = [
  { key: "ppRope", image: ppRopeImg, to: "/products/pp-rope" },
  { key: "hdpeRope", image: hdpeRopeImg, to: "/products/hdpe-rope" },
  { key: "greenNet", image: greenNetImg, to: "/products/green-net" },
];

interface Props {
  onRequestQuote: () => void;
}

const HeroSlider = ({ onRequestQuote }: Props) => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[88vh] min-h-[560px] overflow-hidden bg-primary">
      {slides.map((s, i) => (
        <div
          key={s.key}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <img
            src={s.image}
            alt={t(`products.${s.key}.title`)}
            className={`absolute inset-0 w-full h-full object-cover ${i === current ? "ken-burns" : ""}`}
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        </div>
      ))}

      <div className="container relative z-10 h-full flex items-center">
        <div className="max-w-2xl">
          <p className="text-accent font-display font-semibold tracking-[0.2em] text-xs md:text-sm uppercase mb-4 slide-fade-in" key={`tag-${current}`}>
            {t("hero.tagline")}
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.05] mb-5 slide-fade-in" key={`h-${current}`}>
            {t(`products.${slides[current].key}.title`)}
          </h1>
          <p className="text-primary-foreground/90 text-lg md:text-xl font-medium mb-2 slide-fade-in" key={`s-${current}`}>
            {t("hero.subtitle")}
          </p>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-xl mb-8 slide-fade-in" key={`d-${current}`}>
            {t(`products.${slides[current].key}.desc`)}
          </p>
          <div className="flex flex-wrap gap-3 slide-fade-in" key={`b-${current}`}>
            <Button variant="accent" size="lg" onClick={onRequestQuote}>{t("hero.getQuote")}</Button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); openWhatsApp(); }}>
              <Button variant="whatsapp" size="lg"><MessageCircle className="w-5 h-5" /> {t("hero.whatsappNow")}</Button>
            </a>
            <Link to={slides[current].to}>
              <Button variant="hero-outline" size="lg"><FileText className="w-5 h-5" /> {t("hero.viewProduct", { defaultValue: "View Product" })}</Button>
            </Link>
          </div>
        </div>
      </div>

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 backdrop-blur border border-white/25 text-white hover:bg-white/25 flex items-center justify-center transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 backdrop-blur border border-white/25 text-white hover:bg-white/25 flex items-center justify-center transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === current ? "w-10 bg-accent" : "w-4 bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
