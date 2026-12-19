import Link from "next/link";
import { Header, Footer } from "@/components/Shell";

export default function NotFound() {
  return (
    <>
      <Header back={{ href: "/", label: "صفحة مش موجودة" }} />
      <main className="page">
        <div className="wrap" style={{ textAlign: "center", paddingTop: 40 }}>
          <h1>الصفحة مش موجودة</h1>
          <p className="lead">يمكن الرابط اتغيّر أو الصفحة اتشالت.</p>
          <Link className="btn btn-p" href="/">رجوع للرئيسية</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
