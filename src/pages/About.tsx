import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import { Globe, Factory, PackageCheck, Truck } from "lucide-react";

const About = () => {
  const { t } = useTranslation();

  const capabilities = [
    {
      icon: Factory,
      title: t("about.capabilities.manufacturing.title", { defaultValue: "Manufacturing & Sourcing" }),
      desc: t("about.capabilities.manufacturing.desc", {
        defaultValue: "In-house production capabilities combined with a vetted supplier network for diverse product lines.",
      }),
    },
    {
      icon: PackageCheck,
      title: t("about.capabilities.quality.title", { defaultValue: "Quality Inspection" }),
      desc: t("about.capabilities.quality.desc", {
        defaultValue: "Multi-stage quality checks — raw material testing, in-process monitoring, and pre-dispatch inspection.",
      }),
    },
    {
      icon: Truck,
      title: t("about.capabilities.packaging.title", { defaultValue: "Packaging & Dispatch" }),
      desc: t("about.capabilities.packaging.desc", {
        defaultValue: "Export-grade packaging with shrink-wrap, palletisation, and containerised loading for safe transit.",
      }),
    },
    {
      icon: Globe,
      title: t("about.capabilities.export.title", { defaultValue: "Export Operations" }),
      desc: t("about.capabilities.export.desc", {
        defaultValue: "Full export documentation, customs clearance support, and logistics coordination to destination ports.",
      }),
    },
  ];

  const markets = [
    t("about.markets.middleEast", { defaultValue: "Middle East" }),
    t("about.markets.africa", { defaultValue: "Africa" }),
    t("about.markets.europe", { defaultValue: "Europe" }),
    t("about.markets.india", { defaultValue: "India (Domestic)" }),
  ];

  return (
    <>
      <Helmet>
        <title>{t("about.metaTitle", { defaultValue: "About Dwitron Global – Industrial & Agricultural Supply Company" })}</title>
        <meta
          name="description"
          content={t("about.metaDescription", {
            defaultValue:
              "Learn about Dwitron Global — a trusted manufacturer, exporter & supplier of industrial and agricultural products based in Ahmedabad, Gujarat, India.",
          })}
        />
        <link rel="canonical" href="https://dwitronglobal.com/about" />
        <meta property="og:title" content={t("about.metaTitle", { defaultValue: "About Dwitron Global – Industrial & Agricultural Supply Company" })} />
        <meta
          property="og:description"
          content={t("about.metaDescription", {
            defaultValue:
              "Learn about Dwitron Global — a trusted manufacturer, exporter & supplier of industrial and agricultural products based in Ahmedabad, Gujarat, India.",
          })}
        />
        <meta property="og:url" content="https://dwitronglobal.com/about" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.about")}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">{t("hero.subtitle")}</p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <SectionHeading title={t("about.whoWeAre", { defaultValue: "Who We Are" })} />
          <div className="prose prose-gray max-w-none space-y-4 text-muted-foreground">
            <p>
              {t("about.whoWeAreP1", {
                defaultValue:
                  "Dwitron Global is an Ahmedabad-based manufacturer, exporter and supplier focused on three flagship product categories — PP Rope, HDPE Rope and Green Shade Net. We serve agriculture, construction, marine, industrial, packaging and warehousing sectors across India and 30+ international markets.",
              })}
            </p>
            <p>
              {t("about.whoWeAreP2", {
                defaultValue:
                  "Our mission is to deliver high-quality, export-grade ropes and shade nets at competitive prices — backed by modern manufacturing, multi-stage quality assurance, bulk production capacity, fast delivery and full customisation in diameter, GSM, colour and packaging. We work with wholesalers, distributors, contractors, OEMs and private-label buyers across the Middle East, Africa, Europe, Asia and beyond.",
              })}
            </p>
          </div>
        </div>
      </section>

      <section className="section-gradient py-12 md:py-16">
        <div className="container">
          <SectionHeading
            title={t("about.capabilitiesTitle", { defaultValue: "Our Capabilities" })}
            subtitle={t("about.capabilitiesSubtitle", {
              defaultValue: "End-to-end supply chain management from manufacturing floor to your warehouse.",
            })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((c) => (
              <div key={c.title} className="bg-card rounded-lg p-6 border industrial-shadow card-hover text-center">
                <div className="w-12 h-12 rounded-full accent-gradient flex items-center justify-center mx-auto mb-4">
                  <c.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading title={t("about.valuesTitle", { defaultValue: "Our Values" })} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              title: t("about.values.integrity.title", { defaultValue: "Integrity" }),
              desc: t("about.values.integrity.desc", {
                defaultValue: "Transparent pricing, honest communication, and dependable commitments.",
              }),
            },
            {
              title: t("about.values.qualityFirst.title", { defaultValue: "Quality First" }),
              desc: t("about.values.qualityFirst.desc", {
                defaultValue: "No compromise on material grade, finish, or packaging standards.",
              }),
            },
            {
              title: t("about.values.customerFocus.title", { defaultValue: "Customer Focus" }),
              desc: t("about.values.customerFocus.desc", {
                defaultValue: "Flexible order quantities, custom specifications, and responsive support.",
              }),
            },
          ].map((v) => (
            <div key={v.title} className="text-center p-6">
              <h3 className="font-display font-semibold text-accent text-lg mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-gradient py-12 md:py-16">
        <div className="container">
          <SectionHeading
            title={t("about.marketsTitle", { defaultValue: "Export Focus Markets" })}
            subtitle={t("about.marketsSubtitle", { defaultValue: "Serving businesses across key global regions." })}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {markets.map((m) => (
              <div key={m} className="bg-card rounded-lg p-6 text-center border industrial-shadow">
                <Globe className="w-8 h-8 text-primary mx-auto mb-2" />
                <span className="font-display font-semibold text-foreground">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
