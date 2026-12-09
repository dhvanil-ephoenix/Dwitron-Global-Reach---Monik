import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const products = [
  "PP Rope", "HDPE Rope", "Green Shade Net", "Other",
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QuoteFormDialog = ({ open, onOpenChange }: Props) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", product: "", message: "" });
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await supabase.functions.invoke('submit-inquiry', {
        body: { ...form, source: 'quote_form' },
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", phone: "", email: "", product: "", message: "" });
        onOpenChange(false);
      }, 3000);
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">{t("quoteForm.title")}</DialogTitle>
          <DialogDescription>{t("quoteForm.subtitle")}</DialogDescription>
        </DialogHeader>
        {submitted ? (
          <div className="flex flex-col items-center py-8 gap-3">
            <CheckCircle className="w-12 h-12 text-accent" />
            <p className="font-display font-semibold text-lg">{t("quoteForm.thankYou")}</p>
            <p className="text-sm text-muted-foreground text-center">{t("quoteForm.thankYouMsg")}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input placeholder={`${t("quoteForm.name")} *`} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
            <Input placeholder={`${t("quoteForm.phone")} *`} required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
            <Input placeholder={t("quoteForm.email")} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
            <Select value={form.product} onValueChange={(v) => setForm({ ...form, product: v })}>
              <SelectTrigger><SelectValue placeholder={t("quoteForm.product")} /></SelectTrigger>
              <SelectContent>
                {products.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
            <Textarea placeholder={t("quoteForm.message")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} rows={3} />
            <Button type="submit" variant="accent" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> {t("quoteForm.sending")}</> : t("quoteForm.submit")}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuoteFormDialog;
