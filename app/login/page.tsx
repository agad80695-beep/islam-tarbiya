"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Header, Footer } from "@/components/Shell";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const sb = supabaseBrowser();
    if (!sb) return setErr("الدخول هيتفتح قريب.");
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setErr("الإيميل أو كلمة السر غلط.");
    router.push("/account");
  }

  return (
    <>
      <Header back={{ href: "/", label: "دخول" }} />
      <main className="page">
        <div className="wrap">
          <h1>تسجيل الدخول</h1>
          <p className="lead">ادخل بحسابك وكمّل من حيث وقفت.</p>
          <form onSubmit={submit} className="prose" style={{ display: "grid", gap: 10 }}>
            <input className="field" type="email" required placeholder="الإيميل" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="field" type="password" required placeholder="كلمة السر" value={password} onChange={(e) => setPassword(e.target.value)} />
            {err && <p style={{ color: "var(--brand)" }}>{err}</p>}
            <button className="btn btn-p" disabled={busy}>{busy ? "بندخل..." : "دخول"}</button>
          </form>
          <p className="lead" style={{ marginTop: 14 }}>معندكش حساب؟ <Link href="/signup" style={{ color: "var(--brand)" }}>أنشئ حساب</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
