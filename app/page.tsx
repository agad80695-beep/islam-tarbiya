import Link from "next/link";
import { courses, toArabic } from "@/data/courses";
import { site } from "@/lib/site";
import CourseCard from "@/components/CourseCard";
import { Arrow, Book, Doc, Mail, Wallet } from "@/components/icons";

export default function Home() {
  const lessons = courses.reduce((n, c) => n + c.lessons, 0);
  const subjects = new Set(courses.map((c) => c.subject)).size;

  return (
    <>
      <header className="top" id="top">
        <div className="wrap top-in">
          <Link className="brand" href="/">
            <span className="mk">إ</span>
            <span className="bt"><b>{site.name}</b><span>{site.tagline}</span></span>
          </Link>
          <button className="burger" aria-label="القائمة"><i /><i /><i /></button>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div className="kicker"><span className="dot" /> منصة {site.teacher.name}</div>
          <h1>افهم المنهج<br /><span className="hl">بدل ما تحفظه.</span></h1>
          <p className="lede">شرح مبسّط لكل درس، ملازم، وامتحانات إلكترونية بتتصحح فورًا، ومتابعة معاك لحد الامتحان.</p>
          <div className="hero-cta">
            <Link className="btn btn-p" href="#courses">اشترك في كورس <Arrow size={17} /></Link>
            <Link className="btn btn-g" href="#courses">شوف الكورسات</Link>
          </div>

          <div className="hero-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="heroImg" src="/images/hero.jpg" alt="" />
            <div className="shot-grad" />
            <div className="shot-name">
              <b>{site.teacher.name}</b>
              <span>{site.teacher.role}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats rv">
          <div className="stats-in" style={{ ["--cols" as string]: 3 }}>
            <div><b data-count={courses.length}>{toArabic(courses.length)}</b><span>كورس</span></div>
            <div><b data-count={lessons}>{toArabic(lessons)}</b><span>حصة</span></div>
            <div><b data-count={subjects}>{toArabic(subjects)}</b><span>مواد</span></div>
          </div>
        </div>
      </div>

      <section className="sec" id="courses">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">الكورسات</span>
              <h2>ابدأ من الكورس اللي محتاجه</h2>
            </div>
            <Link className="more" href="/courses">الكل <Arrow size={14} /></Link>
          </div>
          <div className="rail">
            {courses.map((c, i) => (
              <CourseCard key={c.slug} course={c} delay={(i % 4) as 0 | 1 | 2 | 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="why-box rv">
            <span className="eyebrow">ليه تذاكر هنا</span>
            <h2>كل اللي محتاجه في مكان واحد</h2>

            <div className="wi">
              <span className="num">٠١</span>
              <div><b>شرح على المنهج بالحرف</b><p>كل درس متقسّم على دروس الكتاب، مش محاضرات طويلة مالهاش آخر.</p></div>
              <span className="ico"><Book /></span>
            </div>
            <div className="wi">
              <span className="num">٠٢</span>
              <div><b>امتحانات بتتصحح فورًا</b><p>تحل، تشوف درجتك، وتشوف الشرح لكل سؤال غلطت فيه.</p></div>
              <span className="ico"><Doc /></span>
            </div>
            <div className="wi">
              <span className="num">٠٣</span>
              <div><b>متابعة وواجبات أسبوعية</b><p>بتشوف تقدمك في كل باب، والأستاذ بيقف على اللي متأخر.</p></div>
              <span className="ico"><Mail /></span>
            </div>
            <div className="wi">
              <span className="num">٠٤</span>
              <div><b>محفظة ودفع سهل</b><p>{site.payment.note}، والوصول بيفضل معاك.</p></div>
              <span className="ico"><Wallet /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="teacher rv">
            <div className="tphoto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.teacher.photo} alt="" />
            </div>
            <div className="tbody">
              <span className="eyebrow">عن الأستاذ</span>
              <h2>{site.teacher.name}</h2>
              {site.teacher.bio ? <p>{site.teacher.bio}</p> : null}
              <div className="chips">
                <span>فلسفة ومنطق</span><span>علم نفس</span><span>ثانوي عام</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cta-box rv">
            <h2>ابدأ أول درس النهاردة</h2>
            <p>سجّل حسابك، اختار كورسك، وذاكر من موبايلك في أي وقت.</p>
            <Link className="btn btn-w" href="/signup">اشترك في كورس</Link>
            <span className="note">{site.payment.note}</span>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="fbrand">
            <span className="mk">إ</span>
            <span className="bt"><b>{site.name}</b><span>منصة الفلسفة والمنطق</span></span>
          </div>
          <div className="flinks">
            <Link href="/courses">الكورسات</Link>
            <Link href="/about">عن الأستاذ</Link>
            <Link href="/faq">الأسئلة الشائعة</Link>
            <Link href="/contact">تواصل معنا</Link>
          </div>
          <p className="disc">© ٢٠٢٦ {site.name}. الأسعار المعروضة تجريبية لحد ما تتحدد الأسعار النهائية.</p>
        </div>
      </footer>
    </>
  );
}
