import { courses } from "@/data/courses";
import { pageMeta } from "@/lib/seo";
import { Header, Footer } from "@/components/Shell";
import CourseCard from "@/components/CourseCard";

export const metadata = pageMeta({
  title: "الكورسات",
  description: "كل كورسات الفلسفة والمنطق وعلم النفس مع أستاذ إسلام تربية: حصص مسجّلة، ملازم، وامتحانات إلكترونية بتتصحح فورًا.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main className="page">
        <div className="wrap">
          <h1>الكورسات</h1>
          <p className="lead">اختار مادتك وصفّك، وابدأ من أول درس.</p>
          <div className="grid2">
            {courses.map((c, i) => <CourseCard key={c.slug} course={c} delay={(i % 4) as 0 | 1 | 2 | 3} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
