import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, toArabic } from "@/data/courses";
import { site } from "@/lib/site";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { courseSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { Arrow, Check, Doc, Dots, Lock, Play } from "@/components/icons";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = courses.find((x) => x.slug === params.slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.title} · ${c.grade}`,
    description: `كورس ${c.title} مع ${site.teacher.name} لطلاب ${c.grade}: ${toArabic(c.lessons)} حصة، ${toArabic(c.hours)} ساعات، ملازم، وامتحانات إلكترونية بتتصحح فورًا.`,
    path: `/course/${c.slug}`,
  });
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const c = courses.find((x) => x.slug === params.slug);
  if (!c) notFound();

  const titles = c.lessonTitles ?? [];
  const done = 0;

  return (
    <div className="cwrap">
      <JsonLd data={courseSchema(c)} />

      <header className="top" id="top">
        <div className="wrap top-in">
          <Link className="top-back" href="/courses" aria-label="رجوع"><Arrow size={18} /></Link>
          <span className="top-title">تفاصيل الكورس</span>
          <button className="burger" aria-label="مشاركة"><Dots /></button>
        </div>
      </header>

      <div className="wrap">
        <div className="chero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="heroImg" src={c.cover} alt={c.title} />
          <div className="grad" />
          <div className="ctop">
            {c.badge ? <span className={`badge${c.badge.tone === "ghost" ? " alt" : ""}`}>{c.badge.tone === "solid" && <i />} {c.badge.text}</span> : <span />}
            <span className="badge alt">{c.grade}</span>
          </div>
          <div className="ttl">
            <h1>{c.title}</h1>
            <div className="sub">مع {site.teacher.name} · {c.subject}</div>
          </div>
        </div>

        <div className="chiprow">
          <span className="chip b">{c.subject}</span>
          <span className="chip">{c.grade}</span>
          <span className="chip">منهج ٢٠٢٦</span>
        </div>

        <div className="cmeta">
          <span>{toArabic(c.lessons)} حصة</span><i />
          <span>{toArabic(c.hours)} ساعات</span><i />
          <span>ملازم PDF</span>
        </div>

        <div className="crow2">
          <span className="pav">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.teacher.photo} alt="" />
          </span>
          <div><b>{site.teacher.name}</b><span>{site.teacher.role}</span></div>
          <Link className="fol" href="/about">عن الأستاذ</Link>
        </div>

        <div className="buy rv">
          <div className="row">
            <div className="pr">
              <b>{toArabic(c.price)}</b><span>ج.م</span>
              {c.oldPrice ? <s>{toArabic(c.oldPrice)}</s> : null}
            </div>
            {c.isPlaceholder && <span className="tag">سعر تجريبي</span>}
          </div>
          <Link className="btn btn-p" href={`/checkout?course=${c.slug}`}>اشترك في الكورس <Arrow size={17} /></Link>
          <div className="fine"><span>دفع مرة واحدة</span><span>·</span><span>وصول دائم</span><span>·</span><span>ملازم PDF</span></div>
        </div>

        <div className="prog rv d1">
          <div className="pt"><b>خلصت {toArabic(done)} من {toArabic(c.lessons)} حصة</b><span>{toArabic(0)}٪</span></div>
          <div className="bar"><i style={{ width: "0%" }} /></div>
        </div>

        <div className="lhead"><h2>محتوى الكورس</h2><span>{toArabic(c.lessons)} حصة · {toArabic(c.hours)} ساعات</span></div>

        {titles.length === 0 && <p className="empty-note">محتوى الكورس بيتجهز، هيتنشر قبل بداية الدراسة.</p>}
        {titles.map((t, i) => (
          <div key={t} className={`lesson ${i === 0 ? "now" : "lock"} rv`}>
            <span className="n">{toArabic(i + 1).padStart(2, "٠")}</span>
            <span className="ln"><b>{t}</b><span>{i === 0 ? "ابدأ من هنا" : "مقفول"}</span></span>
            <span className="st">{i === 0 ? <Play /> : <Lock />}</span>
          </div>
        ))}

        <div className="exam rv">
          <span className="ei"><Doc size={19} /></span>
          <div><b>امتحان الباب الأول</b><span>تصحيح فوري</span></div>
          <Link className="go" href="#">ابدأ</Link>
        </div>
      </div>

      <div className="sticky">
        <div className="sticky-in">
          <div className="pr"><b>{toArabic(c.price)} ج.م</b>{c.oldPrice ? <span>بدل {toArabic(c.oldPrice)}</span> : null}</div>
          <Link className="btn btn-p" href={`/checkout?course=${c.slug}`}>اشترك الآن</Link>
        </div>
      </div>
    </div>
  );
}
