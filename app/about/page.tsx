import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Header, Footer } from "@/components/Shell";
import JsonLd from "@/components/JsonLd";
import { teacherSchema } from "@/lib/schema";

export const metadata = pageMeta({
  title: "عن أستاذ إسلام تربية",
  description: "أستاذ إسلام تربية، مدرس الفلسفة والمنطق وعلم النفس للثانوي العام. طريقة شرح تقوم على الفهم قبل الحفظ.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <Header back={{ href: "/", label: "عن الأستاذ" }} />
      <main className="page">
        <JsonLd data={teacherSchema()} />
        <div className="wrap">
          <h1>{site.teacher.name}</h1>
          <p className="lead">{site.teacher.role}</p>
          <div className="teacher rv">
            <div className="tphoto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.teacher.photo} alt={site.teacher.name} />
            </div>
          </div>
          <div className="prose">
            <p>النبذة المكتوبة بخط الأستاذ هتتنشر هنا قبل الإطلاق.</p>
            <h2>طريقة الشرح</h2>
            <p>كل درس بيبدأ من فكرة واحدة واضحة، وبعدها بنشوفها في مثال من حياتنا، وبعد كده بنحفظ اللي لازم يتحفظ. الحصص قصيرة ومقسّمة على دروس الكتاب، والملازم بتغطي نفس الترتيب.</p>
            <h2>المواد</h2>
            <ul><li>الفلسفة</li><li>المنطق</li><li>علم النفس والاجتماع</li></ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
