import ProductPageLayout from "@/components/ProductPageLayout";
import SectionHeading from "@/components/SectionHeading";
import mulchingFilmImg from "@/assets/products/mulching-film.jpg";

const MulchingFilm = () => (
  <ProductPageLayout
    title="Mulching Film"
    metaTitle="Mulching Film Manufacturer – Black & Silver | Dwitron Global"
    metaDescription="Buy agricultural mulching film in black & black-silver options for weed control, moisture retention & yield improvement. Export quality from India."
    heroDescription="Agricultural mulching films that boost crop yields through effective weed suppression and soil moisture management."
    canonicalPath="/products/mulching-film"
    heroImage={mulchingFilmImg}
  >
    <div className="max-w-4xl mx-auto">
      <SectionHeading title="Available Options" centered={false} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {[{ title: "Black Mulching Film", desc: "Complete light blocking for maximum weed suppression." }, { title: "Black-Silver Mulching Film", desc: "Reflective surface for light management and pest repulsion." }].map((o) => (
          <div key={o.title} className="bg-muted rounded-lg p-5 border">
            <h3 className="font-display font-semibold text-foreground mb-1">{o.title}</h3>
            <p className="text-sm text-muted-foreground">{o.desc}</p>
          </div>
        ))}
      </div>

      <SectionHeading title="Benefits" centered={false} />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
        {["Effective weed control without chemicals", "Soil moisture retention", "Soil temperature regulation", "Improved crop yield", "Reduced fertiliser leaching", "Cleaner produce at harvest"].map((a) => (
          <li key={a} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full accent-gradient shrink-0" />{a}</li>
        ))}
      </ul>
    </div>
  </ProductPageLayout>
);

export default MulchingFilm;
