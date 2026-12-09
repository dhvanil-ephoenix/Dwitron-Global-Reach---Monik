import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";

const posts: Record<string, { title: string; content: string; productKey: string; date: string }> = {
  "pp-rope-virgin-vs-reprocessed": {
    title: "How to Choose PP Rope: Virgin vs Reprocessed – A Buyer's Guide",
    productKey: "ppRope",
    date: "2025-01-15",
    content:
      "When sourcing polypropylene (PP) rope for industrial or agricultural applications, understanding the difference between virgin, semi-virgin, and reprocessed grades is essential for making cost-effective decisions without compromising quality.\n\n**Virgin PP Rope** is made from 100% fresh polypropylene granules. It offers the highest tensile strength, consistent colour, and superior UV resistance. Ideal for marine, export-grade packaging, and safety-critical applications.\n\n**Semi-Virgin PP Rope** blends fresh and recycled material. It provides a good balance of strength and cost — suitable for general packaging, agricultural tying, and light industrial use.\n\n**Reprocessed PP Rope** uses recycled polypropylene and is the most economical option. Best suited for non-critical bundling, temporary tying, and budget-conscious bulk requirements.\n\n**How to decide?** Consider your application's load requirements, exposure to UV/weather, and budget. For export orders, virgin-grade is recommended. For domestic agricultural use, semi-virgin or reprocessed may be perfectly adequate.\n\nContact Dwitron Global for samples and competitive pricing across all PP rope grades.",
  },
  "hdpe-rope-marine-guide": {
    title: "HDPE Rope for Marine & Industrial Use: Complete Buying Guide",
    productKey: "hdpeRope",
    date: "2025-02-02",
    content:
      "HDPE (High-Density Polyethylene) rope is the workhorse of marine, fishing and heavy industrial sectors. Its unique combination of high tensile strength, low water absorption and excellent UV/chemical resistance makes it the preferred choice over natural and even other synthetic ropes for tough environments.\n\n**Why HDPE Rope?**\n\nHDPE rope **floats on water** — a critical safety feature for marine and fishing operations. It resists saltwater, oils, most chemicals and intense UV exposure, retaining strength for years outdoors. Unlike nylon, it does not absorb moisture, so it maintains the same strength wet or dry.\n\n**Construction Types**\n\n**3-strand twisted**: Cost-effective and easy to splice. Common for general utility and tying applications.\n\n**4-strand twisted**: Balanced strength and flexibility — ideal for agricultural and light industrial use.\n\n**Sizing Guide**\n\n**3–6mm**: Light-duty tying, sports equipment and packaging.\n\n**8–12mm**: General marine use, cargo lashing and light rigging.\n\n**14–20mm**: Heavy lifting, mooring, towing and industrial hoisting.\n\n**24mm+**: Custom orders for vessels, cranes and offshore applications.\n\n**Selection Checklist**\n\n1. Working Load Limit (WLL) — typically 1/5 to 1/12 of breaking strength.\n2. Exposure environment — saltwater, UV, chemicals, abrasion.\n3. Splice & knot compatibility — braided ropes hold knots better but require special splicing.\n4. Colour coding — useful for inventory and safety differentiation.\n\nDwitron Global manufactures HDPE rope in 2mm–32mm sizes, 3-strand and 4-strand braided constructions and custom colours — export-ready for marine, fishing, industrial and agricultural buyers worldwide. Request samples today.",
  },
  "shade-net-percentage-guide": {
    title: "Green Shade Net Percentage Guide: 50%, 75% or 90% – Which Is Right?",
    productKey: "greenNet",
    date: "2025-01-05",
    content:
      "The shade percentage of a net determines how much sunlight it blocks. Choosing the right percentage is critical for plant health and productivity.\n\n**50% Shade Net**: Allows generous sunlight while reducing intensity. Ideal for vegetable nurseries, flower cultivation, and light-sensitive crops that still need good light exposure.\n\n**75% Shade Net**: The most versatile option. Suitable for general nurseries, parking areas, poultry houses, and construction safety netting.\n\n**90% Shade Net**: Maximum shade for protecting delicate seedlings, creating dark environments for mushroom cultivation, and heavy-duty construction screening.\n\n**GSM Matters Too**: Higher GSM (grams per square metre) means heavier, more durable fabric. 90 GSM suits temporary installations; 140–160 GSM is ideal for permanent or semi-permanent structures.\n\nDwitron Global offers shade nets across all percentages and GSM ranges. Request samples today.",
  },
};

const BlogPost = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? posts[slug] : null;

  if (!post) {
    return (
      <div className="container py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground mb-4">
          {t("blog.postNotFound", { defaultValue: "Post Not Found" })}
        </h1>
        <Link to="/blog" className="text-accent hover:underline">
          ← {t("blog.backToBlog", { defaultValue: "Back to Blog" })}
        </Link>
      </div>
    );
  }

  const localizedTitle = t(`blog.posts.${slug}.title`, { defaultValue: post.title });
  const localizedContent = t(`blog.posts.${slug}.content`, { defaultValue: post.content });

  return (
    <>
      <Helmet>
        <title>{`${localizedTitle} | Dwitron Global Blog`}</title>
        <meta name="description" content={localizedContent.substring(0, 155)} />
        <link rel="canonical" href={`https://dwitronglobal.com/blog/${slug}`} />
        <meta property="og:title" content={`${localizedTitle} | Dwitron Global Blog`} />
        <meta property="og:description" content={localizedContent.substring(0, 155)} />
        <meta property="og:url" content={`https://dwitronglobal.com/blog/${slug}`} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={localizedTitle} />
        <meta name="twitter:description" content={localizedContent.substring(0, 155)} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: localizedTitle,
          description: localizedContent.substring(0, 155),
          datePublished: post.date,
          author: { "@type": "Organization", name: "Dwitron Global" },
          publisher: {
            "@type": "Organization",
            name: "Dwitron Global",
            logo: { "@type": "ImageObject", url: "https://dwitronglobal.com/favicon.png" }
          },
          mainEntityOfPage: `https://dwitronglobal.com/blog/${slug}`
        })}</script>
      </Helmet>

      <section className="hero-gradient py-12 md:py-16">
        <div className="container">
          <Link to="/blog" className="inline-flex items-center gap-1 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-4">
            <ArrowLeft className="w-4 h-4" /> {t("blog.backToBlog", { defaultValue: "Back to Blog" })}
          </Link>
          <span className="block text-accent text-sm font-medium mb-2">{t(`products.${post.productKey}.title`)}</span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-primary-foreground max-w-3xl">{localizedTitle}</h1>
          <p className="text-primary-foreground/60 text-sm mt-3">{post.date}</p>
        </div>
      </section>

      <article className="container py-12 md:py-16 max-w-3xl">
        {localizedContent.split("\n\n").map((paragraph, i) => {
          if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
            return (
              <h3 key={i} className="font-display font-semibold text-foreground text-lg mt-6 mb-2">
                {paragraph.replace(/\*\*/g, "")}
              </h3>
            );
          }
          const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
          return (
            <p key={i} className="text-muted-foreground leading-relaxed mb-4">
              {parts.map((part, j) =>
                part.startsWith("**") ? (
                  <strong key={j} className="text-foreground font-semibold">
                    {part.replace(/\*\*/g, "")}
                  </strong>
                ) : (
                  part
                )
              )}
            </p>
          );
        })}
      </article>
    </>
  );
};

export default BlogPost;
