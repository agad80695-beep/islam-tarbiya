import Link from "next/link";
import type { Course } from "@/data/courses";
import { toArabic } from "@/data/courses";
import { Arrow, Star } from "./icons";

export default function CourseCard({ course, delay = 0 }: { course: Course; delay?: 0 | 1 | 2 | 3 }) {
  const linked = !course.isPlaceholder;

  const cover = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={course.cover} alt={course.title} />
      {course.badge && (
        <span className={`badge${course.badge.tone === "ghost" ? " alt" : ""}`}>
          {course.badge.tone === "solid" && <i />} {course.badge.text}
        </span>
      )}
      <span className="grade">{course.grade}</span>
    </>
  );

  return (
    <article className={`card rv${delay ? ` d${delay}` : ""}`}>
      {linked ? (
        <Link href={`/course/${course.slug}`} className="cover">{cover}</Link>
      ) : (
        <div className="cover">{cover}</div>
      )}
      <div className="cbody">
        <h3>{course.title}</h3>
        <div className="meta">
          <span>{toArabic(course.lessons)} حصة</span><i />
          <span>{toArabic(course.hours)} ساعات</span>
          {course.ratingCount ? (
            <>
              <i />
              <span className="rate"><Star /> {toArabic(course.rating ?? 0)}</span>
            </>
          ) : null}
        </div>
        <div className="crow">
          <div className="price">
            <b>{toArabic(course.price)}</b><span>ج.م</span>
            {course.oldPrice ? <s>{toArabic(course.oldPrice)}</s> : null}
          </div>
          {linked ? (
            <Link className="btn btn-s" href={`/course/${course.slug}`}>اشترك <Arrow size={15} /></Link>
          ) : (
            <span className="btn btn-s">اشترك <Arrow size={15} /></span>
          )}
        </div>
        {course.isPlaceholder && <span className="trial">سعر تجريبي</span>}
      </div>
    </article>
  );
}
