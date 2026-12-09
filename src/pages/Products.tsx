import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import SectionHeading from "@/components/SectionHeading";
import ProductCategoryCard from "@/components/ProductCategoryCard";
import ppRopeIcon from "@/assets/icons/pp-rope-icon.webp";
import hdpeRopeIcon from "@/assets/icons/hdpe-rope-icon.webp";
import greenNetIcon from "@/assets/icons/green-net-icon.webp";

const categories = [
  { key: "ppRope", to: "/products/pp-rope", icon: "🪢", iconImage: ppRopeIcon },
  { key: "hdpeRope", to: "/products/hdpe-rope", icon: "⚓", iconImage: hdpeRopeIcon },
  { key: "greenNet", to: "/products/green-net", icon: "🌿", iconImage: greenNetIcon },
];

const Products = () => {
  const { t } = useTranslation();

  const metaTitle = "Our Products – PP Rope, HDPE Rope & Green Shade Net | Dwitron Global";
  const metaDescription = "Explore Dwitron Global's premium product range — PP Rope, HDPE Rope and Green Shade Net. Manufacturer, exporter and bulk supplier from Ahmedabad, India.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/products" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/products" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.products")}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">Three flagship product categories — premium quality, bulk supply and export-ready.</p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading
          title="Premium Manufacturing & Export Range"
          subtitle="Click on any product to view full specifications, applications and customisation options."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c) => (
            <ProductCategoryCard
              key={c.to}
              to={c.to}
              icon={c.icon}
              iconImage={c.iconImage}
              title={t(`products.${c.key}.title`)}
              description={t(`products.${c.key}.desc`)}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Products;
