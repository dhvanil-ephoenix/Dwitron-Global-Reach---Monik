export const WHATSAPP_PHONE = "919664959456";
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}`;

export const buildWhatsAppUrl = (text?: string) =>
  text
    ? `${WHATSAPP_URL}&text=${encodeURIComponent(text)}`
    : WHATSAPP_URL;

export const openWhatsApp = (text?: string) => {
  const url = buildWhatsAppUrl(text);
  window.open(url, "_blank", "noopener,noreferrer");
};
