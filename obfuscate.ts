export function decodeBase64(encoded: string): string {
  if (typeof window === "undefined") return "";
  try {
    return window.atob(encoded);
  } catch {
    return "";
  }
}

export function buildMailtoHref(
  emailEncoded: string,
  subject?: string,
  body?: string
): string {
  const email = decodeBase64(emailEncoded);
  if (!email) return "#contact";
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function buildTelHref(phoneHrefEncoded: string): string {
  const raw = decodeBase64(phoneHrefEncoded);
  return raw ? `tel:${raw}` : "#contact";
}
