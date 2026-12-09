import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import { CheckCircle, Package, Truck, ClipboardCheck } from "lucide-react";

const Quality = () => {
  const { t } = useTranslation();

  const qaSteps = [
    t("quality.qaSteps.rawMaterial", { defaultValue: "Raw material inspection and grading" }),
    t("quality.qaSteps.inProcess", { defaultValue: "In-process quality monitoring" }),
    t("quality.qaSteps.dimensional", { defaultValue: "Dimensional accuracy checks" }),
    t("quality.qaSteps.strength", { defaultValue: "Strength and durability testing" }),
    t("quality.qaSteps.uv", { defaultValue: "UV resistance verification (where applicable)" }),
    t("quality.qaSteps.finalInspection", { defaultValue: "Final product inspection before dispatch" }),
    t("quality.qaSteps.packagingIntegrity", { defaultValue: "Packaging integrity check" }),
    t("quality.qaSteps.documentation", { defaultValue: "Documentation and certification review" }),
  ];

  const packagingOptions = [
    {
      title: t("quality.packaging.standard.title", { defaultValue: "Standard Packaging" }),
      desc: t("quality.packaging.standard.desc", {
        defaultValue: "Shrink-wrapped bundles and coils with printed labels and product information.",
      }),
    },
    {
      title: t("quality.packaging.export.title", { defaultValue: "Export Packaging" }),
      desc: t("quality.packaging.export.desc", {
        defaultValue: "Palletised, stretch-wrapped, and containerised for safe international transit.",
      }),
    },
    {
      title: t("quality.packaging.custom.title", { defaultValue: "Custom Packaging" }),
      desc: t("quality.packaging.custom.desc", {
        defaultValue: "Private labelling, custom bundle sizes, and branded packaging on request.",
      }),
    },
    {
      title: t("quality.packaging.bulk.title", { defaultValue: "Bulk Dispatch" }),
      desc: t("quality.packaging.bulk.desc", {
        defaultValue: "Full container loads (FCL) and less-than-container loads (LCL) with logistics coordination.",
      }),
    },
  ];

  const metaTitle = t("quality.metaTitle", { defaultValue: "Quality Assurance & Packaging – Dwitron Global" });
  const metaDescription = t("quality.metaDescription", {
    defaultValue:
      "Learn about Dwitron Global's quality assurance process, packaging standards, and logistics capabilities for domestic and export orders.",
  });

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/quality" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/quality" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.quality")}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            {t("quality.subtitle", {
              defaultValue: "Rigorous quality assurance and export-grade packaging for every shipment.",
            })}
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading
          title={t("quality.qaTitle", { defaultValue: "Quality Assurance Process" })}
          subtitle={t("quality.qaSubtitle", {
            defaultValue: "Every product goes through a multi-stage inspection checklist before dispatch.",
          })}
        />
        <div className="max-w-2xl mx-auto">
          {qaSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3 mb-4">
              <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-muted-foreground">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-gradient py-12 md:py-16">
        <div className="container">
          <SectionHeading
            title={t("quality.packagingTitle", { defaultValue: "Packaging Options" })}
            subtitle={t("quality.packagingSubtitle", {
              defaultValue: "From standard bundles to fully containerised export shipments.",
            })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packagingOptions.map((p) => (
              <div key={p.title} className="bg-card rounded-lg p-6 border industrial-shadow card-hover">
                <h3 className="font-display font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading
          title={t("quality.logisticsTitle", { defaultValue: "Logistics & Dispatch" })}
          subtitle={t("quality.logisticsSubtitle", {
            defaultValue: "Coordinated logistics for timely delivery — domestic and international.",
          })}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              icon: ClipboardCheck,
              title: t("quality.logistics.documentation.title", { defaultValue: "Documentation" }),
              desc: t("quality.logistics.documentation.desc", {
                defaultValue: "Complete export documentation, certificates of origin, and packing lists.",
              }),
            },
            {
              icon: Package,
              title: t("quality.logistics.packaging.title", { defaultValue: "Packaging" }),
              desc: t("quality.logistics.packaging.desc", {
                defaultValue: "Material-specific packaging to prevent damage during transit.",
              }),
            },
            {
              icon: Truck,
              title: t("quality.logistics.delivery.title", { defaultValue: "Delivery" }),
              desc: t("quality.logistics.delivery.desc", {
                defaultValue: "Road, rail, and sea freight coordination with tracking support.",
              }),
            },
          ].map((l) => (
            <div key={l.title} className="text-center p-6">
              <div className="w-12 h-12 rounded-full accent-gradient flex items-center justify-center mx-auto mb-4">
                <l.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{l.title}</h3>
              <p className="text-sm text-muted-foreground">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Quality;
