import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import cropCoverImg from "@/assets/products/crop-cover.jpg";

const CropCover = () => (
  <ProductPageLayout
    title="Crop Cover"
    metaTitle="Crop Cover Manufacturer – Non-Woven Row Cover | Dwitron Global"
    metaDescription="Buy non-woven crop covers for frost protection, pest control & microclimate management. Lightweight floating row covers for Indian & export markets."
    heroDescription="Lightweight non-woven floating row covers that protect crops from frost, pests, and harsh weather while promoting healthy growth."
    canonicalPath="/products/crop-cover"
    heroImage={cropCoverImg}
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Specifications" centered={false} />
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border rounded-lg overflow-hidden">
          <thead><tr className="bg-primary text-primary-foreground"><th className="p-3 text-left">Parameter</th><th className="p-3 text-left">Details</th></tr></thead>
          <tbody className="divide-y">
            <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">Non-woven polypropylene (spunbond)</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">GSM Range</td><td className="p-3">17–50 GSM</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Type</td><td className="p-3">Floating row cover</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">UV Stabilized</td><td className="p-3">Yes</td></tr>
          </tbody>
        </table>
      </div>

      <SectionHeading title="Benefits" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
        {["Frost & cold protection", "Pest & insect barrier", "Wind damage reduction", "Microclimate creation for faster growth", "Breathable — allows air & moisture exchange", "Reusable across multiple seasons"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>
    </div>
  </ProductPageLayout>
);

export default CropCover;
