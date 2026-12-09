import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SectionHeading from "@/components/SectionHeading";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { WHATSAPP_URL, openWhatsApp } from "@/lib/whatsapp";
import { sendInquiryEmail } from "@/lib/emailjs";

const productOptions = [
  { value: "PP Rope", key: "ppRope" },
  { value: "HDPE Rope", key: "hdpeRope" },
  { value: "Green Shade Net", key: "greenNet" },
  { value: "Other", key: "other" },
];

const Contact = () => {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", product: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      // 1) Keep Supabase logic (save inquiry in DB + existing server-side handling)
      await supabase.functions.invoke("submit-inquiry", {
        body: { ...form, source: "contact_page" },
      });

      // 2) Send EmailJS emails (admin + user thank-you)
      // Do not fail submission if emailjs fails after DB save
      try {
        await sendInquiryEmail({
          name: form.name,
          phone: form.phone,
          email: form.email,
          product: form.product,
          message: form.message,
          source: "contact_page",
        });
      } catch (mailErr) {
        console.error("EmailJS send error:", mailErr);
      }

      setSubmitted(true);
      setForm({ name: "", phone: "", email: "", product: "", message: "" });
    } catch (err) {
      console.error("Submit error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const metaTitle = t("contact.metaTitle", {
    defaultValue: "Contact Dwitron Global – Get a Quote | Ahmedabad, Gujarat",
  });
  const metaDescription = t("contact.metaDescription", {
    defaultValue:
      "Contact Dwitron Global for industrial & agricultural supply inquiries. Call +91 96649 59456, WhatsApp, or fill out our contact form. Ahmedabad, Gujarat.",
  });

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href="https://dwitronglobal.com/contact" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://dwitronglobal.com/contact" />
      </Helmet>

      <section className="hero-gradient py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">{t("nav.contact")}</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            {t("contact.subtitle", {
              defaultValue: "Get in touch for pricing, samples, or custom requirements. We respond within 24 hours.",
            })}
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading title={t("contact.sendMessage", { defaultValue: "Send Us a Message" })} centered={false} />
            {submitted ? (
              <div className="flex flex-col items-center py-12 gap-3 bg-muted rounded-lg">
                <CheckCircle className="w-14 h-14 text-accent" />
                <p className="font-display font-semibold text-xl">{t("quoteForm.thankYou")}</p>
                <p className="text-muted-foreground text-center">
                  {t("contact.successMessage", {
                    defaultValue: "Your inquiry has been received. Our team will contact you within 24 hours.",
                  })}
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-4">
                  Send Another Message
                </Button>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center py-12 gap-3 bg-destructive/10 rounded-lg border border-destructive/20">
                <AlertCircle className="w-14 h-14 text-destructive" />
                <p className="font-display font-semibold text-xl">Submission Failed</p>
                <p className="text-muted-foreground text-center px-4">
                  We couldn't submit your inquiry. Please try again or contact us via WhatsApp.
                </p>
                <Button variant="outline" onClick={() => setError(false)} className="mt-2">
                  Try Again
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder={`${t("quoteForm.name")} *`}
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  disabled={loading}
                />
                <Input
                  placeholder={`${t("quoteForm.phone")} *`}
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={20}
                  disabled={loading}
                />
                <Input
                  placeholder={t("quoteForm.email")}
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  disabled={loading}
                />
                <Select value={form.product} onValueChange={(v) => setForm({ ...form, product: v })} disabled={loading}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("quoteForm.product")} />
                  </SelectTrigger>
                  <SelectContent>
                    {productOptions.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.key === "other" ? t("contact.other", { defaultValue: "Other" }) : t(`products.${p.key}.title`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder={`${t("quoteForm.message")} *`}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={1000}
                  rows={5}
                  disabled={loading}
                />
                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" /> {t("quoteForm.sending")}
                    </>
                  ) : (
                    t("quoteForm.submit")
                  )}
                </Button>
              </form>
            )}
          </div>

          <div>
            <SectionHeading title={t("contact.getInTouch", { defaultValue: "Get In Touch" })} centered={false} />
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{t("contact.address", { defaultValue: "Address" })}</h3>
                  <p className="text-sm text-muted-foreground">
                    B-9/1, Relief Estate, B/h Ekta Hotel, Sarkhej Bavla Road, Sarkhej, Ahmedabad – 382210, Gujarat, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{t("contact.phone", { defaultValue: "Phone" })}</h3>
                  <p className="text-sm text-muted-foreground">
                    <a href="tel:+919664959456" className="hover:text-accent">
                      +91 96649 59456
                    </a>
                    <br />
                    <a href="tel:+919727409160" className="hover:text-accent">
                      +91 97274 09160
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{t("contact.email", { defaultValue: "Email" })}</h3>
                  <p className="text-sm">
                    <a href="mailto:info@dwitronglobal.com" className="text-muted-foreground hover:text-accent">
                      info@dwitronglobal.com
                    </a>
                  </p>
                  <p className="text-sm">
                    <a href="mailto:dwitronglobal@gmail.com" className="text-muted-foreground hover:text-accent">
                      dwitronglobal@gmail.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">WhatsApp</h3>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => { e.preventDefault(); openWhatsApp(); }}
                    className="text-sm text-muted-foreground hover:text-accent"
                  >
                    {t("contact.chatOnWhatsapp", { defaultValue: "Chat with us on WhatsApp →" })}
                  </a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-muted rounded-lg h-64 flex items-center justify-center border">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Google Maps Embed</p>
                <p className="text-xs">Sarkhej, Ahmedabad, Gujarat</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
