import { useTranslation } from "react-i18next";
import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import greenNetFarm from "@/assets/products/green-net-farm.webp";
import greenNetNursery from "@/assets/products/green-net-nursery.webp";
import greenNetTerrace from "@/assets/products/green-net-terrace.webp";
import greenNetParking from "@/assets/products/green-net-parking.webp";
import greenNetLivestock from "@/assets/products/green-net-livestock.webp";
import greenNetConstruction from "@/assets/products/green-net-construction.webp";
import greenNetBalcony from "@/assets/products/green-net-balcony.webp";
import greenNetOrchard from "@/assets/products/green-net-orchard.webp";

const greenNetGallery = [
  { src: greenNetFarm, label: "Farm crop shading" },
  { src: greenNetNursery, label: "Nursery house coverage" },
  { src: greenNetTerrace, label: "Terrace canopy installation" },
  { src: greenNetParking, label: "Parking shed coverage" },
  { src: greenNetLivestock, label: "Livestock shelter" },
  { src: greenNetConstruction, label: "Construction site protection" },
  { src: greenNetBalcony, label: "Balcony privacy screen" },
  { src: greenNetOrchard, label: "Orchard sun protection" },
];

const GreenNet = () => {
  const { t } = useTranslation();

  return (
    <ProductPageLayout
      title={t("products.greenNet.title")}
      metaTitle="Green Shade Net Manufacturer & Exporter India | 50% 75% 90% UV Shade Net | Dwitron Global"
      metaDescription="HDPE green shade net manufacturer & exporter from India in 50%, 75% & 90% shade factor, 90–160 GSM, UV-stabilised mono/tape yarn. Custom widths 1mtr to 6mtr for nurseries, agriculture, poultry, parking, balcony & construction. Bulk export to 30+ countries."
      ogTitle="Dwitron Global Green Shade Net — 50/75/90% UV-Stabilised HDPE"
      ogDescription="Premium agro shade nets in every shade %, GSM and width. Built for nurseries, farms, dairy sheds, parking canopies and construction sites."
      heroDescription={t("products.greenNet.desc")}
      canonicalPath="/products/green-net"
      heroImage={greenNetFarm}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={t("productContent.specifications", { defaultValue: "Specifications" })} centered={false} />
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="p-3 text-left">{t("productContent.parameter", { defaultValue: "Parameter" })}</th><th className="p-3 text-left">{t("productContent.details", { defaultValue: "Details" })}</th></tr></thead>
            <tbody className="divide-y">
              <tr className="bg-card"><td className="p-3 font-medium">Shade Percentage</td><td className="p-3">50%, 75%, 90% (custom available)</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">GSM Range</td><td className="p-3">90–160 GSM</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">HDPE mono/tape yarn, UV stabilized</td></tr>
              <tr className="bg-muted"><td className="p-3 font-medium">Colors</td><td className="p-3">Green, black, green-white (custom)</td></tr>
              <tr className="bg-card"><td className="p-3 font-medium">Width</td><td className="p-3">1mtr to 6mtr (custom widths available)</td></tr>
            </tbody>
          </table>
        </div>

        <SectionHeading title={t("productContent.applications", { defaultValue: "Applications" })} centered={false} />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
          {["Plant nurseries & greenhouses", "Open-field crop shading", "Construction site safety", "Boundary & privacy fencing", "Parking shade structures", "Poultry & livestock shelter", "Balcony and terrace shading", "Orchard & garden protection"].map((a) => (
            <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
          ))}
        </ul>

        <div className="mt-12">
          <SectionHeading title="Application Gallery" centered={false} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {greenNetGallery.map((g) => (
              <figure key={g.label} className="rounded-xl overflow-hidden border industrial-shadow bg-card">
                <img src={g.src} alt={`Green Shade Net – ${g.label}`} loading="lazy" className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500" />
                <figcaption className="p-3 text-xs text-muted-foreground text-center">{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </ProductPageLayout>
  );
};

export default GreenNet;
