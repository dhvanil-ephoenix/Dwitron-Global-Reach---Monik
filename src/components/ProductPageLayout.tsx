import { ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import QuoteFormDialog from "./QuoteFormDialog";
import SectionHeading from "./SectionHeading";
import { Helmet } from "react-helmet-async";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";

interface Props {
  title: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle?: string;
  ogDescription?: string;
  heroDescription: string;
  heroImage?: string;
  canonicalPath: string;
  children: ReactNode;
}

const BASE_URL = "https://dwitronglobal.com";

const ProductPageLayout = ({ title, metaTitle, metaDescription, ogTitle, ogDescription, heroDescription, heroImage, canonicalPath, children }: Props) => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={`${BASE_URL}${canonicalPath}`} />
        <meta property="og:title" content={ogTitle ?? metaTitle} />
        <meta property="og:description" content={ogDescription ?? metaDescription} />
        <meta property="og:url" content={`${BASE_URL}${canonicalPath}`} />
        <meta property="og:type" content="product" />
        {heroImage && <meta property="og:image" content={`${BASE_URL}${heroImage}`} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle ?? metaTitle} />
        <meta name="twitter:description" content={ogDescription ?? metaDescription} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: title,
          description: heroDescription,
          image: heroImage ? `${BASE_URL}${heroImage}` : undefined,
          brand: { "@type": "Brand", name: "Dwitron Global" },
          manufacturer: { "@type": "Organization", name: "Dwitron Global", url: BASE_URL },
          category: "Industrial Manufacturing",
          url: `${BASE_URL}${canonicalPath}`,
          offers: {
            "@type": "Offer",
            url: `${BASE_URL}${canonicalPath}`,
            priceCurrency: "USD",
            price: "0",
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: "Dwitron Global" }
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Products", item: `${BASE_URL}/products` },
            { "@type": "ListItem", position: 3, name: title, item: `${BASE_URL}${canonicalPath}` }
          ]
        })}</script>
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{title}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">{heroDescription}</p>
        </div>
      </section>

      {heroImage && (
        <section className="container -mt-8 mb-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <img
              src={heroImage}
              alt={title}
              className="w-full h-64 md:h-80 object-cover rounded-xl industrial-shadow border"
              loading="eager"
            />
          </div>
        </section>
      )}

      <section className="container py-12 md:py-16">
        {children}
      </section>

      <section className="section-gradient py-12 md:py-16">
        <div className="container text-center">
          <SectionHeading title={t("productPage.interested")} subtitle={t("productPage.interestedSubtitle")} />
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="accent" size="lg" onClick={() => setQuoteOpen(true)}>{t("productPage.requestQuote")}</Button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.preventDefault(); openWhatsApp(); }}>
              <Button variant="whatsapp" size="lg"><MessageCircle className="w-5 h-5" /> {t("productPage.whatsappNow")}</Button>
            </a>
          </div>
        </div>
      </section>

      <QuoteFormDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
};

export default ProductPageLayout;
