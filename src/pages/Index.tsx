import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { MessageCircle, Shield, Truck, DollarSign, Clock, Globe, Factory, Tractor, HardHat, Warehouse, Award, Headphones, Layers } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductCategoryCard from "@/components/ProductCategoryCard";
import QuoteFormDialog from "@/components/QuoteFormDialog";
import HeroSlider from "@/components/HeroSlider";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import ppRopeIcon from "@/assets/icons/pp-rope-icon.webp";
import hdpeRopeIcon from "@/assets/icons/hdpe-rope-icon.webp";
import greenNetIcon from "@/assets/icons/green-net-icon.webp";
import infrastructureImg from "@/assets/infrastructure.webp";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";

const categoryKeys = [
  { key: "ppRope", to: "/products/pp-rope", icon: "🪢", iconImage: ppRopeIcon },
  { key: "hdpeRope", to: "/products/hdpe-rope", icon: "⚓", iconImage: hdpeRopeIcon },
  { key: "greenNet", to: "/products/green-net", icon: "🌿", iconImage: greenNetIcon },
];

const whyUsKeys = [
  { key: "manufacturer", icon: Factory, title: "Manufacturer", desc: "In-house extrusion, weaving and finishing — full control over quality and lead times." },
  { key: "exporter", icon: Globe, title: "Exporter", desc: "Shipping to 30+ countries with complete documentation and logistics support." },
  { key: "quality", icon: Shield, title: "Quality Tested", desc: "Multi-stage QC including tensile, UV and dimensional verification." },
  { key: "pricing", icon: DollarSign, title: "Competitive Pricing", desc: "Factory-direct rates with transparent, no-hidden-cost quotations." },
  { key: "worldwide", icon: Award, title: "Worldwide Supply", desc: "Mundra & Pipavav port access — reliable global container shipments." },
  { key: "bulk", icon: Warehouse, title: "Bulk Orders", desc: "FCL/LCL capacity with ready inventory for wholesalers and contractors." },
  { key: "dispatch", icon: Clock, title: "Fast Dispatch", desc: "On-time production schedules with full pre-shipment inspection." },
  { key: "support", icon: Headphones, title: "Customer Support", desc: "Dedicated account managers responding within 24 hours, 6 days a week." },
  { key: "custom", icon: Layers, title: "Customized Products", desc: "Custom GSM, colour, size, branding and packaging on request." },
];

const industryKeys = [
  { key: "agriculture", icon: Tractor },
  { key: "construction", icon: HardHat },
  { key: "logistics", icon: Truck },
  { key: "manufacturing", icon: Factory },
];

const Index = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { t } = useTranslation();

  const metaTitle = "DWITRON GLOBAL | PP Rope, HDPE Rope & Green Shade Net Manufacturer & Exporter India";
  const metaDescription = "Premium B2B manufacturer & exporter of PP Rope, HDPE Rope and Green Shade Net from Ahmedabad, India. Bulk supply, OEM, private label & worldwide shipping.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Dwitron Global",
          url: "https://dwitronglobal.com",
          description: "Manufacturer, exporter & supplier of PP Rope, HDPE Rope and Green Shade Net from Ahmedabad, India.",
          address: { "@type": "PostalAddress", streetAddress: "B-9/1, Relief Estate, Sarkhej Bavla Road, Sarkhej", addressLocality: "Ahmedabad", addressRegion: "Gujarat", postalCode: "382210", addressCountry: "IN" },
          telephone: ["+919664959456", "+919727409160"],
          email: ["info@dwitronglobal.com", "dwitronglobal@gmail.com"],
          areaServed: ["IN", "AE", "SA", "OM", "KE", "NG", "ZA", "DE", "GB", "US", "AU"],
        })}</script>
      </Helmet>

      {/* Hero Slider */}
      <HeroSlider onRequestQuote={() => setQuoteOpen(true)} />

      {/* About Strip */}
      <section className="container py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-accent font-display font-semibold tracking-[0.2em] text-xs uppercase mb-3">About Dwitron Global</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight">
              Indian Manufacturer of Premium Ropes & Shade Nets
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Based in Ahmedabad, Gujarat, Dwitron Global manufactures and exports a focused range of high-performance industrial products — <strong className="text-foreground">PP Rope, HDPE Rope and Green Shade Net</strong> — for agriculture, construction, marine, industrial and warehousing applications.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With modern manufacturing, integrated quality assurance, bulk production capacity, fast delivery and full customisation, we serve clients across India, the Middle East, Africa, Asia, Europe and beyond.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "30+", l: "Export Countries" },
                { v: "10+", l: "Years Experience" },
                { v: "3", l: "Core Products" },
                { v: "100%", l: "QC Tested" },
              ].map((s) => (
                <div key={s.l} className="bg-muted rounded-lg p-4 text-center">
                  <div className="font-display text-2xl md:text-3xl font-bold text-accent">{s.v}</div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={infrastructureImg} alt="Dwitron Global manufacturing facility" className="rounded-xl premium-shadow w-full h-[420px] object-cover" loading="lazy" />
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-5 py-3 rounded-lg premium-shadow font-display font-semibold">
              Manufacturer • Exporter • Supplier
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories - 4 only */}
      <section className="section-gradient py-16 md:py-20">
        <div className="container">
          <SectionHeading title="Our Core Product Range" subtitle="Three flagship product categories — engineered for export quality and bulk supply." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryKeys.map((c) => (
              <ProductCategoryCard
                key={c.to}
                title={t(`products.${c.key}.title`)}
                description={t(`products.${c.key}.desc`)}
                to={c.to}
                icon={c.icon}
                iconImage={c.iconImage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="bg-background py-16 md:py-20">
        <div className="container">
          <SectionHeading title="Featured Products" subtitle="Best-selling industrial supply products — ready for bulk orders and global export." />
          <FeaturedCarousel />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-gradient py-16 md:py-20">
        <div className="container">
          <SectionHeading title="Why Choose Dwitron Global?" subtitle="Manufacturer-to-export grade quality with full B2B support." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUsKeys.map((item) => (
              <div key={item.key} className="bg-card rounded-xl p-6 border industrial-shadow card-hover">
                <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="container py-16 md:py-20">
        <SectionHeading title={t("industries.title")} subtitle={t("industries.subtitle")} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industryKeys.map((ind) => (
            <div key={ind.key} className="flex flex-col items-center gap-3 p-8 bg-primary/5 rounded-xl border">
              <ind.icon className="w-10 h-10 text-primary" />
              <span className="font-display font-semibold text-foreground">{t(`industries.${ind.key}`)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-gradient py-16 md:py-20">
        <div className="container">
          <SectionHeading title={t("testimonials.title")} subtitle={t("testimonials.subtitle")} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["t1", "t2", "t3"].map((key) => (
              <div key={key} className="bg-card rounded-xl p-6 border industrial-shadow">
                <p className="text-muted-foreground text-sm italic mb-4">"{t(`testimonials.${key}.text`)}"</p>
                <p className="font-display font-semibold text-foreground">{t(`testimonials.${key}.name`)}</p>
                <p className="text-xs text-muted-foreground">{t(`testimonials.${key}.role`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">{t("cta.title")}</h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t("cta.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="accent" size="lg" onClick={() => setQuoteOpen(true)}>{t("cta.getQuote")}</Button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); openWhatsApp(); }}>
              <Button variant="hero-outline" size="lg"><MessageCircle className="w-5 h-5" /> {t("cta.whatsappNow")}</Button>
            </a>
          </div>
        </div>
      </section>

      <QuoteFormDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
};

export default Index;
