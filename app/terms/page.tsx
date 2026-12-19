import { pageMeta } from "@/lib/seo";
import { Header, Footer } from "@/components/Shell";

export const metadata = pageMeta({
  title: "شروط الاستخدام",
  description: "شروط استخدام منصة إسلام تربية: الحساب، الكورسات، الدفع، والاستخدام العادل للمحتوى.",
  path: "/terms",
});

export default function Terms() {
  return (
    <>
      <Header back={{ href: "/", label: "الشروط" }} />
      <main className="page">
        <div className="wrap prose">
          <h1>شروط الاستخدام</h1>
          <h2>الحساب</h2>
          <p>الحساب شخصي، ومينفعش يتشارك مع حد تاني. إحنا بنتابع الدخول من أكتر من جهاز في نفس الوقت.</p>
          <h2>الكورسات</h2>
          <p>الاشتراك بيدي وصول للمحتوى المسجّل والملازم والامتحانات الخاصة بالكورس لمدة الوصول المعلنة.</p>
          <h2>الدفع والاسترجاع</h2>
          <p>الدفع مرة واحدة لكل كورس. الاسترجاع متاح قبل مشاهدة أول درس فقط.</p>
          <h2>المحتوى</h2>
          <p>كل الفيديوهات والملازم ملك للمنصة، وممنوع تحميلها أو إعادة نشرها.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
