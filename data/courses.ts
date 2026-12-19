export type Course = {
  slug: string;
  title: string;
  subject: "فلسفة" | "منطق" | "علم نفس";
  grade: string;
  lessons: number;
  hours: number;
  price: number;
  oldPrice?: number;
  cover: string;
  badge?: { text: string; tone: "solid" | "ghost" };
  rating?: number;
  ratingCount?: number;
  /** true while the numbers are still the owner's placeholders */
  isPlaceholder: boolean;
  lessonTitles?: string[];
};

export const courses: Course[] = [
  {
    slug: "intro-to-philosophy",
    title: "مدخل إلى الفلسفة",
    subject: "فلسفة",
    grade: "ثالثة ثانوي",
    lessons: 12,
    hours: 6,
    price: 250,
    oldPrice: 350,
    cover: "/images/cover-1.jpg",
    badge: { text: "الأكثر مبيعاً", tone: "solid" },
    isPlaceholder: true,
    lessonTitles: [
      "الفلسفة: معناها ومجالها",
      "الفرق بين المعرفة والعلم",
      "مشكلة المعرفة عند اليونان",
      "قيمة الفلسفة في حياتنا",
      "مفهوم المنطق وموضوعه",
      "التصور والتصديق",
      "القضايا والحدود",
      "القياس وأشكاله",
    ],
  },
  {
    slug: "psychology-and-society",
    title: "علم النفس والاجتماع",
    subject: "علم نفس",
    grade: "ثالثة ثانوي",
    lessons: 14,
    hours: 7,
    price: 280,
    cover: "/images/cover-2.jpg",
    badge: { text: "جديد", tone: "ghost" },
    isPlaceholder: true,
  },
  {
    slug: "logic-from-scratch",
    title: "المنطق من الصفر",
    subject: "منطق",
    grade: "ثانية ثانوي",
    lessons: 10,
    hours: 5,
    price: 200,
    oldPrice: 250,
    cover: "/images/cover-3.jpg",
    badge: { text: "خصم ٢٠٪", tone: "ghost" },
    isPlaceholder: true,
  },
  {
    slug: "exam-eve-revision",
    title: "مراجعة ليلة الامتحان",
    subject: "فلسفة",
    grade: "ثالثة ثانوي",
    lessons: 8,
    hours: 4,
    price: 150,
    cover: "/images/cover-4.jpg",
    isPlaceholder: true,
  },
];

export const testimonials: { quote: string; name: string; grade: string }[] = [];

export const toArabic = (n: number) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
