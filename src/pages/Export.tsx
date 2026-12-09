import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import { Globe, Ship, FileText, Tag, Layers, PackageCheck } from "lucide-react";
import exportHero from "@/assets/export-hero.webp";

const regions = [
  { name: "Middle East", countries: "UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain" },
  { name: "Africa", countries: "Kenya, Nigeria, South Africa, Egypt, Tanzania, Ethiopia" },
  { name: "Europe", countries: "Germany, UK, Netherlands, Italy, Spain, Poland" },
  { name: "Asia", countries: "Singapore, Vietnam, Bangladesh, Sri Lanka, Malaysia" },
  { name: "Americas", countries: "USA, Canada, Mexico, Brazil, Chile" },
  { name: "Oceania", countries: "Australia, New Zealand, Fiji" },
];

const capabilities = [
  { icon: Ship, title: "Worldwide Shipping", desc: "FCL & LCL shipments to 30+ countries via Mundra, Pipavav and Nhava Sheva ports." },
  { icon: FileText, title: "Export Documentation", desc: "Complete paperwork — Commercial Invoice, Packing List, BL, COO, Phytosanitary, CHA support." },
  { icon: Layers, title: "OEM Manufacturing", desc: "Custom specifications, GSM, colour and size as per your engineering drawings or samples." },
  { icon: Tag, title: "Private Label", desc: "Your brand, your packaging — neutral packing, custom labels and branded coils available." },
  { icon: PackageCheck, title: "Bulk Orders", desc: "Container-load capacity with reliable lead times and competitive FOB / CIF pricing." },
  { icon: Globe, title: "Multi-Currency Quotes", desc: "USD, EUR, AED, GBP — flexible payment terms via LC, TT and secure channels." },
];

const Export = () => {
  const { t } = useTranslation();
  const metaTitle = "Global Export – PP Rope, HDPE Rope & Green Shade Net Exporter India | Dwitron Global";
  const metaDescription = "Dwitron Global exports premium PP rope, HDPE rope and green shade net to 30+ countries across Middle East, Africa, Europe, Asia and the Americas. OEM, private label and bulk supply.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/export" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/export" />
      </Helmet>

      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img src={exportHero} alt="Global container export" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="container relative z-10 h-full flex flex-col justify-center text-center">
          <p className="text-accent font-display font-semibold tracking-[0.2em] text-xs md:text-sm uppercase mb-3">Worldwide • Trusted • Reliable</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">Global Export Capability</h1>
          <p className="text-primary-foreground/85 max-w-2xl mx-auto text-lg">Shipping premium Indian-manufactured PP rope, HDPE rope and green shade net to over 30 countries across six continents.</p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading title="Export Capabilities" subtitle="End-to-end export services — from custom production to container delivery at destination port." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((c) => (
            <div key={c.title} className="bg-card border rounded-xl p-6 industrial-shadow card-hover">
              <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center mb-4">
                <c.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-gradient py-12 md:py-16">
        <div className="container">
          <SectionHeading title="Export Destinations" subtitle="A glimpse of regions and countries we actively serve." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {regions.map((r) => (
              <div key={r.name} className="bg-card border rounded-xl p-5 industrial-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-5 h-5 text-accent" />
                  <h3 className="font-display font-semibold text-foreground">{r.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{r.countries}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Export;
