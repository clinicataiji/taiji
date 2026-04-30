import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface SiteSettings {
  gtm_id: string;
  ga4_measurement_id: string;
  meta_pixel_id: string;
  google_ads_conversion_id: string;
  google_ads_conversion_label: string;
  hubspot_portal_id: string;
  hubspot_form_id: string;
  hotjar_site_id: string;
  whatsapp_numero: string;
  whatsapp_mensagem: string;
}

const DEFAULTS: SiteSettings = {
  gtm_id: "",
  ga4_measurement_id: "",
  meta_pixel_id: "",
  google_ads_conversion_id: "",
  google_ads_conversion_label: "",
  hubspot_portal_id: "",
  hubspot_form_id: "",
  hotjar_site_id: "",
  whatsapp_numero: "5527981915251",
  whatsapp_mensagem: "Olá, vim pelo site e gostaria de saber mais sobre o tratamento.",
};

let cachedSettings: SiteSettings | null = null;
let fetchPromise: Promise<SiteSettings> | null = null;

async function loadSettings(): Promise<SiteSettings> {
  if (cachedSettings) return cachedSettings;
  if (fetchPromise) return fetchPromise;

  fetchPromise = (async () => {
    const { data } = await supabase
      .from("site_settings")
      .select("chave, valor");

    const settings = { ...DEFAULTS };
    if (data) {
      for (const row of data) {
        const key = row.chave as keyof SiteSettings;
        if (key in settings && row.valor != null) {
          settings[key] = row.valor;
        }
      }
    }
    cachedSettings = settings;
    return settings;
  })();

  return fetchPromise;
}

/** Invalidate cache so next hook mount re-fetches */
export function invalidateSettingsCache(): void {
  cachedSettings = null;
  fetchPromise = null;
}

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings().then((s) => {
      setSettings(s);
      setLoading(false);
    });
  }, []);

  return { settings, loading };
}
