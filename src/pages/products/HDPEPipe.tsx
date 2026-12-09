import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import hdpePipeImg from "@/assets/products/hdpe-pipe.jpg";

const HDPEPipe = () => (
  <ProductPageLayout
    title="HDPE Pipe (Agriculture Pipe)"
    metaTitle="HDPE Pipe Manufacturer & Supplier – Irrigation & Water Supply | Dwitron Global"
    metaDescription="Buy HDPE agriculture pipes in coils and straight lengths for irrigation, water supply & drainage. Fittings available. Bulk supply from Ahmedabad."
    heroDescription="High-density polyethylene pipes for irrigation, water distribution, and drainage — available in coils and straight lengths with fittings."
    canonicalPath="/products/hdpe-pipe"
    heroImage={hdpePipeImg}
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Specifications" centered={false} />
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border rounded-lg overflow-hidden">
          <thead><tr className="bg-primary text-primary-foreground"><th className="p-3 text-left">Parameter</th><th className="p-3 text-left">Details</th></tr></thead>
          <tbody className="divide-y">
            <tr className="bg-card"><td className="p-3 font-medium">Material</td><td className="p-3">High-Density Polyethylene (HDPE)</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">Form</td><td className="p-3">Coils & straight lengths</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Sizes</td><td className="p-3">20mm–110mm (and custom)</td></tr>
            <tr className="bg-muted"><td className="p-3 font-medium">Pressure Rating</td><td className="p-3">PN 2.5 to PN 10</td></tr>
            <tr className="bg-card"><td className="p-3 font-medium">Fittings</td><td className="p-3">Elbows, tees, couplers, end caps available</td></tr>
          </tbody>
        </table>
      </div>

      <SectionHeading title="Applications" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground mb-10">
        {["Drip & sprinkler irrigation", "Borewell water supply", "Agricultural water distribution", "Drainage systems", "Rural water infrastructure", "Industrial fluid transport"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>

      <div className="bg-muted rounded-lg p-6 border">
        <h3 className="font-display font-semibold text-foreground mb-2">Key Features</h3>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>• Corrosion-resistant and lightweight</li>
          <li>• Flexible coil form for easy installation</li>
          <li>• Long service life — 50+ years expected</li>
          <li>• Complete fittings range for turnkey installations</li>
        </ul>
      </div>
    </div>
  </ProductPageLayout>
);

export default HDPEPipe;
