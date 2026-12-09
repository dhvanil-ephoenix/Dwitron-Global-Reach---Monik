import { useTranslation } from "react-i18next";
import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import ppRopeMixedSet from "@/assets/products/pp-rope-mixed-set.webp";
import ppRopeBlueCoil from "@/assets/products/pp-rope-blue-coil.webp";
import ppRopeOrangeCoil from "@/assets/products/pp-rope-orange-coil.webp";
import ppRopeWhiteCoil from "@/assets/products/pp-rope-white-coil.webp";
import ppRopeYellowReal from "@/assets/products/pp-rope-yellow-real.webp";

const ppRopeGallery = [
  { src: ppRopeYellowReal, label: "Real PP rope coil" },
  { src: ppRopeMixedSet, label: "PP rope colour assortment" },
  { src: ppRopeBlueCoil, label: "Blue PP rope coil" },
  { src: ppRopeOrangeCoil, label: "Orange PP rope coil" },
  { src: ppRopeWhiteCoil, label: "White PP rope coil" },
];

const PPRope = () => {
  const { t } = useTranslation();

  return (
    <ProductPageLayout
      title={t("products.ppRope.title")}
      metaTitle="PP Rope Manufacturer & Exporter India | Virgin Polypropylene Rope 2mm–32mm | Dwitron Global"
      metaDescription="Buy premium PP rope from India's trusted manufacturer & exporter. Virgin, semi-virgin & reprocessed polypropylene rope in 2–32mm, 3/4-strand twist, UV-stabilised. Bulk wholesale for packaging, agriculture, marine & cargo lashing — shipped to 30+ countries."
      ogTitle="Dwitron Global PP Rope — Virgin Polypropylene Coils, Made in India"
      ogDescription="Export-grade PP rope in every diameter and colour. High tensile strength, UV-stabilised options, bulk coils ready for worldwide dispatch."
      heroDescription={t("products.ppRope.desc")}
      canonicalPath="/products/pp-rope"
      heroImage={ppRopeYellowReal}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={t("productContent.productTypes", { defaultValue: "Product Types" })} centered={false} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {[
            t("productDetails.ppRope.types.virgin", { defaultValue: "Virgin PP Rope" }),
            t("productDetails.ppRope.types.semiVirgin", { defaultValue: "Semi-Virgin PP Rope" }),
            t("productDetails.ppRope.types.reprocessed", { defaultValue: "Reprocessed PP Rope" }),
            t("productDetails.ppRope.types.commercial", { defaultValue: "Commercial Grade PP Rope" }),
          ].map((item) => (
            <div key={item} className="bg-muted rounded-lg p-4 border">
              <h3 className="font-display font-semibold text-foreground">{item}</h3>
            </div>
          ))}
        </div>

        <SectionHeading title={t("productContent.specifications", { defaultValue: "Specifications" })} centered={false} />
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="p-3 text-left">{t("productContent.parameter", { defaultValue: "Parameter" })}</th>
                <th className="p-3 text-left">{t("productContent.details", { defaultValue: "Details" })}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">Polypropylene (PP)</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">Sizes Available</td><td className="p-3">2mm to 32mm (custom sizes available)</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">Twist Type</td><td className="p-3">3-strand / 4-strand twisted</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">UV Stabilized</td><td className="p-3">Available on request</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">Packaging</td><td className="p-3">Coils / bundles, export-grade wrapping</td></tr>
            </tbody>
          </table>
        </div>

        <SectionHeading title={t("productContent.applications", { defaultValue: "Applications" })} centered={false} />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
          {[
            "Packaging & bundling",
            "Agricultural tying & support",
            "Transport & cargo lashing",
            "Marine & fishing",
            "Construction scaffolding",
            "General industrial use",
          ].map((a) => (
            <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
          ))}
        </ul>

        <div className="mt-10 bg-muted rounded-lg p-6 border">
          <h3 className="font-display font-semibold text-foreground mb-2">{t("productContent.keyFeatures", { defaultValue: "Key Features" })}</h3>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• High tensile strength and consistent twist quality</li>
            <li>• UV-stabilized options for outdoor longevity</li>
            <li>• Lightweight yet strong — easy to handle and store</li>
            <li>• Available in bulk rolls for wholesale and export orders</li>
          </ul>
        </div>

        <div className="mt-12">
          <SectionHeading title="Product Gallery" centered={false} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ppRopeGallery.map((g) => (
              <figure key={g.label} className="rounded-xl overflow-hidden border industrial-shadow bg-card">
                <img src={g.src} alt={`PP Rope – ${g.label}`} loading="lazy" className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500" />
                <figcaption className="p-3 text-xs text-muted-foreground text-center">{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </ProductPageLayout>
  );
};

export default PPRope;
