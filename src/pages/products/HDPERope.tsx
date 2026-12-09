import { useTranslation } from "react-i18next";
import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import hdpeRopeMain from "@/assets/products/hdpe-rope-main.webp";
import hdpeRopeCloseup from "@/assets/products/hdpe-rope-closeup.webp";
import hdpeRopeRange from "@/assets/products/hdpe-rope-range.webp";
import hdpeRopeBundles from "@/assets/products/hdpe-rope-bundles.webp";
import hdpeRopeGauge from "@/assets/products/hdpe-rope-gauge.webp";

const hdpeGallery = [
  { src: hdpeRopeMain, label: "Export-ready HDPE rope coils" },
  { src: hdpeRopeCloseup, label: "Heavy-duty HDPE rope close-up" },
  { src: hdpeRopeRange, label: "HDPE rope colour range" },
  { src: hdpeRopeBundles, label: "Packed HDPE rope bundles" },
  { src: hdpeRopeGauge, label: "Diameter measurement and quality check" },
];

const HDPERope = () => {
  const { t } = useTranslation();

  return (
    <ProductPageLayout
      title={t("products.hdpeRope.title", { defaultValue: "HDPE Rope" })}
      metaTitle="HDPE Rope Manufacturer & Exporter India | Marine Grade 2mm–32mm | Dwitron Global"
      metaDescription="HDPE rope manufacturer & exporter from India — high-density polyethylene rope in 2–32mm, 3/4-strand braided, UV-stabilised & saltwater-resistant. Floats on water, ideal for marine, fishing, rigging, lashing & heavy-duty industrial use. Worldwide bulk supply."
      ogTitle="Dwitron Global HDPE Rope — Marine-Grade Polyethylene, Bulk Export"
      ogDescription="Heavy-duty HDPE rope that floats, resists UV and saltwater. 3/4-strand braids, export-ready coils, custom colours and diameters."
      heroDescription={t("products.hdpeRope.desc", { defaultValue: "High-density polyethylene ropes built for marine, industrial and heavy-duty applications." })}
      canonicalPath="/products/hdpe-rope"
      heroImage={hdpeRopeMain}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Key Features" centered={false} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {[
            "High tensile & breaking strength",
            "Excellent abrasion & weather resistance",
            "Floats on water — ideal for marine use",
            "UV stabilized for outdoor longevity",
            "Resistant to chemicals & saltwater",
            "Lightweight & easy to handle",
          ].map((f) => (
            <div key={f} className="bg-muted rounded-lg p-4 border">
              <span className="text-sm font-medium text-foreground">✓ {f}</span>
            </div>
          ))}
        </div>

        <SectionHeading title="Specifications" centered={false} />
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="p-3 text-left">Parameter</th>
                <th className="p-3 text-left">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">High-Density Polyethylene (HDPE)</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">Sizes Available</td><td className="p-3">2mm to 32mm (custom sizes available)</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">Construction</td><td className="p-3">3-strand / 4-strand braided</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">Colors</td><td className="p-3">Black, blue, green, yellow, white, custom</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">UV Stabilized</td><td className="p-3">Standard on all grades</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">Packaging</td><td className="p-3">Coils, hanks, spools — export-grade wrapping</td></tr>
            </tbody>
          </table>
        </div>

        <SectionHeading title="Applications" centered={false} />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
          {[
            "Marine & shipping operations",
            "Commercial fishing nets & lines",
            "Industrial lifting & rigging",
            "Cargo lashing & securing",
            "Construction & scaffolding",
            "Heavy-duty towing & pulling",
            "Sports & adventure equipment",
            "Agricultural support & tying",
          ].map((a) => (
            <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
          ))}
        </ul>

        <div className="mt-12">
          <SectionHeading title="Product Gallery" centered={false} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {hdpeGallery.map((g) => (
              <figure key={g.label} className="rounded-xl overflow-hidden border industrial-shadow bg-card">
                <img src={g.src} alt={`HDPE Rope – ${g.label}`} loading="lazy" className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500" />
                <figcaption className="p-3 text-xs text-muted-foreground text-center">{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </ProductPageLayout>
  );
};

export default HDPERope;

