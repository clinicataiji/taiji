/**
 * Tracking & Analytics utilities
 * All events pushed to GTM dataLayer for centralized management.
 * GTM then forwards to GA4, Meta Pixel, Google Ads, Hotjar as configured.
 */

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

// ── UTM helpers ──────────────────────────────────────────────

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const UTM_STORAGE_KEY = "taiji_utm";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}

/** Capture UTM params from current URL and persist to localStorage */
export function captureUtmParams(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm: UtmParams = {};
    let found = false;
    for (const key of UTM_KEYS) {
      const val = params.get(key);
      if (val) {
        utm[key] = val;
        found = true;
      }
    }
    if (found) {
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
  } catch {
    // localStorage not available
  }
}

/** Get stored UTM params */
export function getUtmParams(): UtmParams {
  try {
    const raw = localStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Build human-readable UTM suffix for WhatsApp messages */
export function getUtmSuffix(): string {
  const utm = getUtmParams();
  if (!utm.utm_source) return "";
  const parts = [utm.utm_source];
  if (utm.utm_medium) parts.push(utm.utm_medium);
  if (utm.utm_campaign) parts.push(utm.utm_campaign);
  return ` [origem: ${parts.join(" - ")}]`;
}

// ── Cookie consent ───────────────────────────────────────────

const CONSENT_KEY = "taiji_cookie_consent";

export type ConsentLevel = "all" | "essential" | null;

export function getConsent(): ConsentLevel {
  try {
    return localStorage.getItem(CONSENT_KEY) as ConsentLevel;
  } catch {
    return null;
  }
}

export function setConsent(level: "all" | "essential"): void {
  try {
    localStorage.setItem(CONSENT_KEY, level);
  } catch {
    // noop
  }
}

export function hasMarketingConsent(): boolean {
  return getConsent() === "all";
}

// ── dataLayer push ───────────────────────────────────────────

function push(event: string, params?: Record<string, unknown>): void {
  window.dataLayer = window.dataLayer || [];
  const payload: Record<string, unknown> = { event, ...params };

  // Debug mode in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Tracking]", event, params);
  }

  window.dataLayer.push(payload);
}

// ── Public event helpers ─────────────────────────────────────

export function trackPageView(pagePath: string, pageTitle: string): void {
  push("page_view", { page_path: pagePath, page_title: pageTitle });
}

export function trackWhatsAppClick(buttonLabel: string): void {
  push("whatsapp_click", {
    page_location: window.location.pathname,
    button_label: buttonLabel,
  });
  // Meta Lead event
  push("meta_lead", { page_location: window.location.pathname });
  // Google Ads conversion
  push("google_ads_whatsapp_conversion");
}

export function trackFormSubmit(formName: string): void {
  push("form_submit", {
    form_name: formName,
    page_location: window.location.pathname,
  });
  // Meta Contact event
  push("meta_contact", { form_name: formName });
  // Google Ads secondary conversion
  push("google_ads_form_conversion");
}

export function trackTratamentoView(): void {
  push("tratamento_page_view");
  push("meta_view_content", { content_name: "Tratamentos" });
}

export function trackBibliotecaDownload(artigoTitulo: string, artigoId: string): void {
  push("biblioteca_download", {
    artigo_titulo: artigoTitulo,
    artigo_id: artigoId,
  });
}

export function trackAgendamentoIntent(): void {
  push("agendamento_intent", { page_location: window.location.pathname });
}

export function trackMetaViewContent(contentName: string): void {
  push("meta_view_content", { content_name: contentName });
}

export function trackSectionView(sectionName: string): void {
  push(`section_view_${sectionName}`, { page_location: window.location.pathname });
}

export function trackScrollDepth(depth: number): void {
  push("scroll_depth", { depth_percentage: depth, page_location: window.location.pathname });
}
