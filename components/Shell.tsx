import Link from "next/link";
import { site } from "@/lib/site";
import { Arrow } from "./icons";

export function Header({ back }: { back?: { href: string; label: string } }) {
  return (
    <header className="top" id="top">
      <div className="wrap top-in">
        {back ? (
          <Link className="top-back" href={back.href} aria-label="رجوع"><Arrow size={18} /></Link>
        ) : (
          <Link className="brand" href="/">
            <span className="mk">إ</span>
            <span className="bt"><b>{site.shortName}</b><span>{site.tagline}</span></span>
          </Link>
        )}
        {back ? <span className="top-title">{back.label}</span> : <span />}
        <Link className="burger" href="/courses" aria-label="الكورسات"><i /><i /><i /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fbrand">
          <span className="mk">إ</span>
          <span className="bt"><b>{site.shortName}</b><span>منصة الفلسفة والمنطق</span></span>
        </div>
        <div className="flinks">
          <Link href="/courses">الكورسات</Link>
          <Link href="/about">عن الأستاذ</Link>
          <Link href="/contact">تواصل معنا</Link>
          <Link href="/privacy">الخصوصية</Link>
          <Link href="/terms">الشروط</Link>
        </div>
        <p className="disc">© ٢٠٢٦ {site.name}. الأسعار المعروضة تجريبية لحد ما تتحدد الأسعار النهائية.</p>
      </div>
    </footer>
  );
}
