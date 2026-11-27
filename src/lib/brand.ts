export const BRAND = {
  name: "Keyrook",
  domain: "keyroook.com",
  tagline: "Game keys, DLC, subscriptions and gift cards, delivered to your account",
} as const;

/** The public origin. A *.vercel.app value is ignored so canonicals, sitemaps and emails always use the real domain. */
export function publicOrigin(value: string | undefined): string | null {
  const v = value?.trim();
  if (!v || /\.vercel\.app(?:[/:]|$)/i.test(v)) return null;
  return v.replace(/\/+$/, "");
}

export const SITE_URL = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? `https://www.${BRAND.domain}`;
export const COMPANY_REGISTERED = true;

export function getBaseUrl(): string {
  return publicOrigin(process.env.APP_URL) ?? SITE_URL;
}
