import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import { Tractor, HardHat, Anchor, Fish, Truck, Factory, Package, Warehouse, Home } from "lucide-react";

const Applications = () => {
  const { t } = useTranslation();

  const sectors = [
    { icon: Tractor, title: "Agriculture", desc: "Shade nets for nurseries, ropes for tying & support, crop protection covers and farm boundary fencing." },
    { icon: HardHat, title: "Construction", desc: "Safety scaffolding nets, debris containment, heavy-duty ropes for hoisting and site enclosures." },
    { icon: Anchor, title: "Marine", desc: "HDPE ropes for mooring, anchoring and rigging — engineered to resist saltwater corrosion, UV and constant flexing." },
    { icon: Fish, title: "Fishing", desc: "High-strength rope and netting for trawlers, fish farms and aquaculture — buoyant, knot-friendly and abrasion resistant." },
    { icon: Truck, title: "Transportation", desc: "Cargo lashing ropes and tying solutions for trucks, trailers, containers and rail freight." },
    { icon: Factory, title: "Industrial", desc: "General-purpose industrial ropes and shade netting for factories, refineries and plants." },
    { icon: Package, title: "Packaging", desc: "Bundling and bale tying ropes for export-grade packaging and palletisation." },
    { icon: Warehouse, title: "Warehousing", desc: "Partition curtains and shade netting for inventory protection and warehouse zoning." },
    { icon: Home, title: "Home & Commercial", desc: "Shade netting for patios, parking, awnings and balconies — premium UV-stabilised options for long outdoor life." },
  ];

  const metaTitle = "Applications of PP Rope, HDPE Rope & Green Shade Net | Dwitron Global";
  const metaDescription = "Discover real-world applications of Dwitron Global products across agriculture, construction, marine, fishing, transportation, industrial, packaging, warehousing and home & commercial sectors.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/applications" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/applications" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.applications", { defaultValue: "Applications" })}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">From farm fields to ocean fleets — see where our ropes and shade nets perform every day.</p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading title="Industries & Sectors We Serve" subtitle="Engineered, tested and trusted across nine major application areas worldwide." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((s) => (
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

export default Applications;
