"use client";
import { useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Header, Footer } from "@/components/Shell";

export default function Signup() {
  const [f, setF] = useState({ name: "", phone: "", grade: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setMsg("");
    const sb = supabaseBrowser();
    if (!sb) return setErr("التسجيل هيتفتح قريب.");
    setBusy(true);
    const { error } = await sb.auth.signUp({
      email: f.email,
      password: f.password,
      options: { data: { full_name: f.name, phone: f.phone, grade: f.grade } },
    });
    setBusy(false);
    if (error) return setErr(error.message);
    setMsg("بعتنالك إيميل تأكيد. افتحه وبعدها ادخل.");
  }

  return (
    <>
      <Header back={{ href: "/", label: "حساب جديد" }} />
      <main className="page">
        <div className="wrap">
          <h1>أنشئ حسابك</h1>
          <p className="lead">دقيقة واحدة وتقدر تبدأ أول درس.</p>
          <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
            <input className="field" required placeholder="الاسم" value={f.name} onChange={set("name")} />
            <input className="field" required placeholder="رقم الموبايل" value={f.phone} onChange={set("phone")} />
            <select className="field" required value={f.grade} onChange={set("grade")}>
              <option value="">اختار الصف</option>
              <option>الأول الثانوي</option>
              <option>الثاني الثانوي</option>
              <option>الثالث الثانوي</option>
            </select>
            <input className="field" type="email" required placeholder="الإيميل" value={f.email} onChange={set("email")} />
            <input className="field" type="password" required minLength={8} placeholder="كلمة السر" value={f.password} onChange={set("password")} />
            {err && <p style={{ color: "var(--brand)", fontSize: 13 }}>{err}</p>}
            {msg && <p style={{ color: "var(--ink2)", fontSize: 13 }}>{msg}</p>}
            <button className="btn btn-p" disabled={busy}>{busy ? "بنعمل الحساب..." : "إنشاء الحساب"}</button>
          </form>
          <p className="lead" style={{ marginTop: 14 }}>عندك حساب؟ <Link href="/login" style={{ color: "var(--brand)" }}>ادخل</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
