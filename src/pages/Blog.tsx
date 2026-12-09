import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    slug: "pp-rope-virgin-vs-reprocessed",
    productKey: "ppRope",
    title: "How to Choose PP Rope: Virgin vs Reprocessed – A Buyer's Guide",
    excerpt:
      "Understand the differences between virgin, semi-virgin, and reprocessed PP rope to make the right sourcing decision for your application.",
    date: "2025-01-15",
  },
  {
    slug: "hdpe-rope-marine-guide",
    productKey: "hdpeRope",
    title: "HDPE Rope for Marine & Industrial Use: Complete Buying Guide",
    excerpt:
      "Why HDPE rope is the preferred choice for marine, fishing and heavy industrial lifting — strength, sizing, construction and selection tips.",
    date: "2025-02-02",
  },
  {
    slug: "shade-net-percentage-guide",
    productKey: "greenNet",
    title: "Green Shade Net Percentage Guide: 50%, 75% or 90% – Which Is Right?",
    excerpt: "Choosing the right shade percentage for nurseries, open-field farming, parking and construction — a practical guide.",
    date: "2025-01-05",
  },
];

const Blog = () => {
  const { t } = useTranslation();

  const metaTitle = "Blog & Insights – PP Rope, HDPE Rope & Green Shade Net Guides | Dwitron Global";
  const metaDescription = "Expert buying guides and industry knowledge for PP Rope, HDPE Rope and Green Shade Net — by Dwitron Global, India's premium B2B manufacturer & exporter.";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/blog" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/blog" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.blog")}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            {t("blog.subtitle", { defaultValue: "Expert guides and industry knowledge for smarter sourcing decisions." })}
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block bg-card rounded-xl border overflow-hidden card-hover industrial-shadow"
            >
              <div className="h-40 hero-gradient flex items-center justify-center">
                <span className="text-5xl opacity-60">📝</span>
              </div>
              <div className="p-5">
                <span className="text-xs font-medium text-accent">{t(`products.${post.productKey}.title`)}</span>
                <h3 className="font-display font-semibold text-foreground mt-1 mb-2 leading-snug group-hover:text-accent transition-colors">
                  {t(`blog.posts.${post.slug}.title`, { defaultValue: post.title })}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {t(`blog.posts.${post.slug}.excerpt`, { defaultValue: post.excerpt })}
                </p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
                    {t("blog.read", { defaultValue: "Read" })} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default Blog;
