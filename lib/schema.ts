import { SITE_URL, BRAND } from "./seo";
import { site } from "./site";
import type { Course } from "@/data/courses";

export function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#org`,
    name: BRAND,
    alternateName: ["إسلام تربية", "منصة أستاذ إسلام تربية"],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    description: "منصة تعليمية لشرح الفلسفة والمنطق وعلم النفس لطلاب الثانوي العام.",
    areaServed: "EG",
    inLanguage: "ar",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND,
    inLanguage: "ar",
    publisher: { "@id": `${SITE_URL}/#org` },
  };
}

export function teacherSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about#teacher`,
    name: site.teacher.name,
    alternateName: ["أستاذ إسلام تربية", "إسلام تربية"],
    jobTitle: "مدرس الفلسفة والمنطق",
    image: `${SITE_URL}${site.teacher.photo}`,
    worksFor: { "@id": `${SITE_URL}/#org` },
    url: `${SITE_URL}/about`,
  };
}

export function courseSchema(c: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: `${c.title} مع ${site.teacher.name} لطلاب ${c.grade}.`,
    provider: { "@id": `${SITE_URL}/#org` },
    inLanguage: "ar",
    url: `${SITE_URL}/course/${c.slug}`,
    ...(c.ratingCount
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating, reviewCount: c.ratingCount } }
      : {}),
    offers: {
      "@type": "Offer",
      price: c.price,
      priceCurrency: "EGP",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/course/${c.slug}`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${c.hours}H`,
    },
  };
}
