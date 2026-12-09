import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import oilsImg from "@/assets/products/oils-lubricants.jpg";

const OilsLubricants = () => (
  <ProductPageLayout
    title="Oils & Lubricants"
    metaTitle="Industrial & Automotive Oils & Lubricants Supplier | Dwitron Global"
    metaDescription="Buy automotive and industrial oils and lubricants for machinery, vehicles & industrial operations. Bulk supply and export from Ahmedabad, India."
    heroDescription="Premium automotive and industrial lubricants engineered for reliable performance in machinery, vehicles, and heavy-duty operations."
    canonicalPath="/products/oils-lubricants"
    heroImage={oilsImg}
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Product Range" centered={false} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {[
          { title: "Automotive Oils", desc: "Engine oils, gear oils, transmission fluids for cars, trucks, and commercial vehicles." },
          { title: "Industrial Lubricants", desc: "Hydraulic oils, cutting oils, compressor oils, and specialty lubricants for factory machinery." },
          { title: "Greases", desc: "Multi-purpose and specialty greases for bearings, chains, and high-temperature applications." },
          { title: "Specialty Fluids", desc: "Brake fluids, coolants, and rust-preventive oils for automotive and industrial use." },
        ].map((o) => (
          <div key={o.title} className="bg-muted rounded-lg p-5 border">
            <h3 className="font-display font-semibold text-foreground mb-1">{o.title}</h3>
            <p className="text-sm text-muted-foreground">{o.desc}</p>
          </div>
        ))}
      </div>

      <SectionHeading title="Applications" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
        {["Automotive fleet maintenance", "Factory & plant machinery", "Agricultural equipment", "Construction machinery", "Power generation systems", "General industrial operations"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>
    </div>
  </ProductPageLayout>
);

export default OilsLubricants;
