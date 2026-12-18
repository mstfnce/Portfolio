export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const prodVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodVercel) {
    return `https://${prodVercel.replace(/\/+$/, "")}`;
  }

  const previewVercel = process.env.VERCEL_URL?.trim();
  if (previewVercel) {
    return `https://${previewVercel.replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}
