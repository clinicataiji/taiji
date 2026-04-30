"use client";

import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/tracking";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const handleClick = () => {
    trackWhatsAppClick("Botão flutuante WhatsApp");
  };

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
      aria-label="Falar pelo WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}
