import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Header, Footer } from "@/components/Shell";

export const metadata = pageMeta({
  title: "تواصل معنا",
  description: "طرق التواصل مع منصة أستاذ إسلام تربية: واتساب، إيميل، أو نموذج الرسائل.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <Header back={{ href: "/", label: "تواصل معنا" }} />
      <main className="page">
        <div className="wrap">
          <h1>تواصل معنا</h1>
          <p className="lead">لو عندك سؤال عن كورس أو عن الدفع، ابعتلنا وهنرد عليك.</p>
          <div className="prose">
            <p>رقم الواتساب الرسمي هيتنشر هنا قبل الإطلاق.</p>
            <p>الإيميل: {site.contactEmail || "لسه بيتحدد"}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
