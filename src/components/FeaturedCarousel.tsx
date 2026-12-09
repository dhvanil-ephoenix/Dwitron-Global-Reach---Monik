import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import QuoteFormDialog from "./QuoteFormDialog";

import ppRopeImg from "@/assets/products/pp-rope-mixed-set.webp";
import hdpeRopeImg from "@/assets/products/hdpe-rope-main.webp";
import greenNetImg from "@/assets/products/green-net-nursery.webp";

const featuredProducts = [
  { key: "ppRope", image: ppRopeImg, to: "/products/pp-rope", tag: "Best Seller" },
  { key: "hdpeRope", image: hdpeRopeImg, to: "/products/hdpe-rope", tag: "Marine Grade" },
  { key: "greenNet", image: greenNetImg, to: "/products/green-net", tag: "Agriculture" },
];

const FeaturedCarousel = () => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisibleCount(w < 768 ? 1 : w < 1024 ? 2 : w < 1280 ? 3 : 4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, featuredProducts.length - visibleCount);
  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(maxIndex, c + 1));

  return (
    <>
      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex justify-center transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * (100 / visibleCount)}%)` }}
          >
            {featuredProducts.map((product) => (
              <div
                key={product.key}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <div className="bg-card rounded-xl border overflow-hidden industrial-shadow card-hover group">
                  <div className="relative h-56 bg-muted overflow-hidden">
                    <img
                      src={product.image}
                      alt={t(`products.${product.key}.title`)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded accent-gradient text-accent-foreground">
                      {product.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-foreground text-lg mb-1">{t(`products.${product.key}.title`)}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{t(`products.${product.key}.desc`)}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="accent"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => { e.preventDefault(); setQuoteOpen(true); }}
                      >
                        Get Quote
                      </Button>
                      <Link to={product.to}>
                        <Button variant="outline" size="sm">Details</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {maxIndex > 0 && (
          <>
            <button onClick={prev} disabled={current === 0} className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border industrial-shadow flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all z-10" aria-label="Previous products">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} disabled={current >= maxIndex} className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border industrial-shadow flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all z-10" aria-label="Next products">
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all ${i === current ? "accent-gradient w-6" : "bg-border w-2"}`} aria-label={`Go to slide ${i + 1}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <QuoteFormDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
};

export default FeaturedCarousel;
