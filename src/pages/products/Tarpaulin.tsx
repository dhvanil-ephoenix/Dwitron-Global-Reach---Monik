import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import tarpaulinImg from "@/assets/products/tarpaulin.jpg";

const Tarpaulin = () => (
  <ProductPageLayout
    title="Tarpaulin"
    metaTitle="Tarpaulin Manufacturer – Waterproof, Heavy Duty | Dwitron Global"
    metaDescription="Buy heavy-duty waterproof tarpaulins for transport, storage, construction & monsoon protection. Bulk supply & export from Ahmedabad."
    heroDescription="Heavy-duty waterproof tarpaulins designed for demanding transport, storage, and weather protection applications."
    canonicalPath="/products/tarpaulin"
    heroImage={tarpaulinImg}
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Specifications" centered={false} />
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border rounded-lg overflow-hidden">
          <thead><tr className="bg-primary text-primary-foreground"><th className="p-3 text-left">Parameter</th><th className="p-3 text-left">Details</th></tr></thead>
          <tbody className="divide-y">
            <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">HDPE / PE laminated woven fabric</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">GSM Range</td><td className="p-3">70–200 GSM</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Waterproof</td><td className="p-3">Yes — fully waterproof</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">Tear Resistant</td><td className="p-3">Reinforced edges and eyelets</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Colors</td><td className="p-3">Blue, green, silver, white (custom)</td></tr>
          </tbody>
        </table>
      </div>

      <SectionHeading title="Applications" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
        {["Truck & vehicle cargo covers", "Warehouse & outdoor storage", "Construction site protection", "Monsoon & rain protection", "Agricultural drying yards", "Temporary shelter & events"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>
    </div>
  </ProductPageLayout>
);

export default Tarpaulin;
