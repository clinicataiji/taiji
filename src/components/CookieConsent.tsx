"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getConsent, setConsent } from "@/lib/tracking";
import next from "next";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show banner if user hasn't made a choice yet
    if (getConsent() === null) {
      // Small delay so it doesn't flash on load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    setConsent("all");
    setVisible(false);
    // Reload to inject marketing pixels
    window.location.reload();
  };

  const handleEssentialOnly = () => {
    setConsent("essential");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[60] p-4 animate-fade-up"
      style={{ animationDuration: "400ms" }}
    >
      <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl shadow-lg shadow-black/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1 text-sm text-muted-foreground leading-relaxed">
          Utilizamos cookies para melhorar sua experiência e analisar o tráfego do site.{" "}
          <Link href="/privacidade" className="text-primary font-medium hover:underline">
            Política de Privacidade
          </Link>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={handleEssentialOnly}
            className="px-4 py-2 text-sm font-medium border border-border rounded-lg text-muted-foreground hover:bg-muted transition-colors active:scale-95"
          >
            Apenas essenciais
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors active:scale-95"
          >
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  );
}
