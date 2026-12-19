import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://islam-tarbiya-app.vercel.app";
export const BRAND = "الفيلسوف إسلام تربية";
export const SHORT = "إسلام تربية";

type Args = { title: string; description: string; path: string; noIndex?: boolean };

export function pageMeta({ title, description, path, noIndex }: Args): Metadata {
  const url = SITE_URL + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: BRAND,
      locale: "ar_EG",
      type: "website",
    },
  };
}
