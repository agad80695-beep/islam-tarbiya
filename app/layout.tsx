import type { Metadata, Viewport } from "next";
import "./globals.css";
import MotionLayer from "@/components/MotionLayer";
import { BRAND, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} | منصة أ/ إسلام تربية للفلسفة والمنطق`,
    template: `%s | ${BRAND}`,
  },
  description:
    "منصة أستاذ إسلام تربية لشرح الفلسفة والمنطق وعلم النفس لطلاب الثانوي العام: كورسات، ملازم، وامتحانات إلكترونية بتتصحح فورًا.",
  keywords: ["الفيلسوف إسلام تربية", "إسلام تربية", "أستاذ إسلام تربية", "منصة أستاذ إسلام تربية", "فلسفة ومنطق", "علم النفس", "الثانوي العام"],
  applicationName: BRAND,
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FAF4EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="stylesheet" href="/fonts.css" />
      </head>
      <body>
        {children}
        <MotionLayer />
      </body>
    </html>
  );
}
