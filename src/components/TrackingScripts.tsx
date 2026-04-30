"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, usePathname } from 'next/navigation';;
import { useSettings } from "@/hooks/useSettings";
import {
  captureUtmParams,
  hasMarketingConsent,
  trackPageView,
  trackScrollDepth,
} from "@/lib/tracking";

/**
 * Injects GTM and handles page-level tracking.
 * Respects cookie consent: marketing pixels only fire if user accepted "all".
 */
export default function TrackingScripts() {
  const { settings, loading } = useSettings();
  const location = usePathname();
  const gtmInjected = useRef(false);
  const scrollTracked = useRef(new Set<number>());

  // Capture UTM on first load
  useEffect(() => {
    captureUtmParams();
  }, []);

  // GTM is now injected statically in index.html — no dynamic injection needed

  // Track page views on route changes
  useEffect(() => {
    trackPageView(location, document.title);
    scrollTracked.current = new Set();
  }, [location]);

  // Scroll depth tracking
  useEffect(() => {
    const thresholds = [25, 50, 75, 100];

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((scrollTop / docHeight) * 100);

      for (const t of thresholds) {
        if (pct >= t && !scrollTracked.current.has(t)) {
          scrollTracked.current.add(t);
          trackScrollDepth(t);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  return null;
}
