import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import nonWovenImg from "@/assets/products/non-woven-fabric.png";

const NonWovenFabric = () => (
  <ProductPageLayout
    title="Non Woven Fabric"
    metaTitle="Non Woven Fabric Manufacturer – PP Spunbond Fabric | Dwitron Global"
    metaDescription="Buy premium non-woven polypropylene fabric for agriculture, packaging, furniture, medical & industrial applications. Export quality from Ahmedabad, India."
    heroDescription="High-quality non-woven polypropylene fabric for agriculture, packaging, furniture upholstery, medical, and industrial applications."
    heroImage={nonWovenImg}
    canonicalPath="/products/non-woven-fabric"
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Specifications" centered={false} />
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border rounded-lg overflow-hidden">
          <thead><tr className="bg-primary text-primary-foreground"><th className="p-3 text-left">Parameter</th><th className="p-3 text-left">Details</th></tr></thead>
          <tbody className="divide-y">
            <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">Polypropylene (PP) Spunbond</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">GSM Range</td><td className="p-3">10–120 GSM</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Width</td><td className="p-3">0.1m–3.2m (custom widths available)</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">Colors</td><td className="p-3">White, black, blue, green, red & custom colors</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">UV Stabilized</td><td className="p-3">Available on request</td></tr>
          </tbody>
        </table>
      </div>

      <SectionHeading title="Applications" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
        {["Agriculture — crop cover & weed barrier", "Packaging & wrapping material", "Furniture upholstery lining", "Medical gowns, masks & hygiene products", "Bag manufacturing (D-cut & W-cut bags)", "Mattress & pillow interlining", "Shoe & garment interlining", "Industrial filtration"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>
    </div>
  </ProductPageLayout>
);

export default NonWovenFabric;
