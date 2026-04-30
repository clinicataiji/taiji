import { getUtmSuffix } from "@/lib/tracking";

const WHATSAPP_NUMBER = "5527981915251";
const DEFAULT_MESSAGE = "Olá, vim pelo site e gostaria de saber mais sobre o tratamento.";

export function getWhatsAppUrl(message?: string) {
  const base = message || DEFAULT_MESSAGE;
  const utmSuffix = getUtmSuffix();
  const msg = encodeURIComponent(base + utmSuffix);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}
