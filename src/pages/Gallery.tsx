import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import ppRopeMixedSet from "@/assets/products/pp-rope-mixed-set.webp";
import ppRopeBlueCoil from "@/assets/products/pp-rope-blue-coil.webp";
import ppRopeOrangeCoil from "@/assets/products/pp-rope-orange-coil.webp";
import ppRopeWhiteCoil from "@/assets/products/pp-rope-white-coil.webp";
import ppRopeYellowReal from "@/assets/products/pp-rope-yellow-real.webp";
import hdpeRopeMain from "@/assets/products/hdpe-rope-main.webp";
import hdpeRopeBundles from "@/assets/products/hdpe-rope-bundles.webp";
import hdpeRopeGauge from "@/assets/products/hdpe-rope-gauge.webp";
import greenNetFarm from "@/assets/products/green-net-farm.webp";
import greenNetNursery from "@/assets/products/green-net-nursery.webp";
import greenNetTerrace from "@/assets/products/green-net-terrace.webp";
import greenNetParking from "@/assets/products/green-net-parking.webp";
import greenNetLivestock from "@/assets/products/green-net-livestock.webp";
import greenNetConstruction from "@/assets/products/green-net-construction.webp";
import greenNetBalcony from "@/assets/products/green-net-balcony.webp";
import greenNetOrchard from "@/assets/products/green-net-orchard.webp";
import infrastructure from "@/assets/infrastructure.webp";
import exportHero from "@/assets/export-hero.webp";

const items = [
  { src: ppRopeMixedSet, label: "PP Rope – Colour Range" },
  { src: ppRopeYellowReal, label: "PP Rope – Real Factory Coil" },
  { src: ppRopeBlueCoil, label: "PP Rope – Blue Coil" },
  { src: ppRopeOrangeCoil, label: "PP Rope – Orange Coil" },
  { src: ppRopeWhiteCoil, label: "PP Rope – White Coil" },
  { src: hdpeRopeMain, label: "HDPE Rope – Export Coil Set" },
  { src: hdpeRopeBundles, label: "HDPE Rope – Packed Colour Bundles" },
  { src: hdpeRopeGauge, label: "HDPE Rope – Diameter Inspection" },
  { src: greenNetFarm, label: "Green Shade Net – Farm Application" },
  { src: greenNetNursery, label: "Green Shade Net – Nursery House" },
  { src: greenNetTerrace, label: "Green Shade Net – Terrace Canopy" },
  { src: greenNetParking, label: "Green Shade Net – Parking Coverage" },
  { src: greenNetLivestock, label: "Green Shade Net – Livestock Shelter" },
  { src: greenNetConstruction, label: "Green Shade Net – Construction Safety" },
  { src: greenNetBalcony, label: "Green Shade Net – Balcony Privacy" },
  { src: greenNetOrchard, label: "Green Shade Net – Orchard Protection" },
  { src: infrastructure, label: "Manufacturing Facility" },
  { src: exportHero, label: "Container Export Loading" },
];

const Gallery = () => {
  const { t } = useTranslation();
  const metaTitle = "Gallery – Products, Factory & Export Operations | Dwitron Global";
  const metaDescription = "Browse Dwitron Global's gallery — premium product photography, factory infrastructure, packaging, and container loading for export shipments worldwide.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/gallery" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/gallery" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.gallery", { defaultValue: "Gallery" })}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">A visual tour of our products, manufacturing facility and global export operations.</p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading title="Our Work in Pictures" subtitle="Product close-ups, factory floors, packaging, container loading & more." />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((it, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-xl border industrial-shadow">
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="w-full h-56 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent text-primary-foreground text-sm font-medium p-3">
                {it.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
};

export default Gallery;
