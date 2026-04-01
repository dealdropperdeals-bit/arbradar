type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

export function trackProductEvent(event: string, payload: AnalyticsPayload = {}) {
  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", event, payload);
  }
}
