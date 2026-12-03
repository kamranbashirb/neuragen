export type ConversionEvent =
  | "cta_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "service_page_view"
  | "audio_demo_play"
  | "adaptive_audio_start"
  | "estimator_apply"
  | "resource_download"
  | "portfolio_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  event: ConversionEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params ?? {});
  }
}
