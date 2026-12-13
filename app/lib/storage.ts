const DEFAULT_SITE_URL = "http://localhost";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = raw && raw.length > 0 ? raw : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, "");
}

export function getStorageUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) {
    return getSiteUrl();
  }

  // Return already-qualified URLs as-is
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${getSiteUrl()}${normalizedPath}`;
}