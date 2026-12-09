import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";

const PREFILL = "Hello, I am interested in your products. Please share details.";

const WhatsAppButton = () => (
  <a
    href={buildWhatsAppUrl(PREFILL)}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      e.preventDefault();
      openWhatsApp(PREFILL);
    }}
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="w-7 h-7 text-primary-foreground" />
  </a>
);

export default WhatsAppButton;
