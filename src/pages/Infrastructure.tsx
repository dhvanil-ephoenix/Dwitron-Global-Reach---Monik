import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import { Factory, Warehouse, ClipboardCheck, PackageCheck, Truck, Ship } from "lucide-react";
import infrastructureImg from "@/assets/infrastructure.webp";

const stages = [
  { icon: Factory, title: "Factory", desc: "Modern production lines with automated extrusion, weaving and finishing machinery for consistent output." },
  { icon: Warehouse, title: "Warehouse", desc: "Spacious climate-controlled warehouse with dedicated zones for raw materials and finished goods." },
  { icon: ClipboardCheck, title: "Quality Testing", desc: "In-house QC lab with tensile, GSM, UV-resistance and dimensional testing equipment." },
  { icon: PackageCheck, title: "Packing", desc: "Shrink-wrap, palletisation, custom labelling and export-grade packaging on every order." },
  { icon: Truck, title: "Loading", desc: "Stuffing dock with forklift handling for safe, efficient FCL and LCL container loading." },
  { icon: Ship, title: "Container Export", desc: "Direct coordination with Mundra & Pipavav ports for global shipments to 30+ countries." },
];

const Infrastructure = () => {
  const { t } = useTranslation();
  const metaTitle = "Infrastructure & Manufacturing Facility | Dwitron Global Ahmedabad";
  const metaDescription = "Tour Dwitron Global's modern manufacturing infrastructure in Ahmedabad — factory, warehouse, quality testing lab, packing zone and container loading dock for global export.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/infrastructure" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/infrastructure" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.infrastructure", { defaultValue: "Infrastructure" })}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">Built for scale. Engineered for export quality.</p>
        </div>
      </section>

      <section className="container -mt-8 mb-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <img src={infrastructureImg} alt="Dwitron Global manufacturing facility" className="w-full h-72 md:h-96 object-cover rounded-xl premium-shadow border" loading="eager" />
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading title="From Raw Material to Container" subtitle="Every stage of our integrated infrastructure is designed for consistent quality and on-time delivery." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stages.map((s) => (
            <div key={s.title} className="bg-card border rounded-xl p-6 industrial-shadow card-hover">
              <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Infrastructure;
