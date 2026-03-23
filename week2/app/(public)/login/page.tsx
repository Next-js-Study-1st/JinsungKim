import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authCookieKey } from "@/lib/auth";

async function loginAction() {
  "use server";

  const cookieStore = await cookies();
  cookieStore.set(authCookieKey, "demo-user", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/feed");
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-line bg-card p-8">
        <h1 className="text-2xl font-bold">로그인</h1>
        <p className="mt-2 text-sm text-muted">mock 인증 흐름으로 /feed 접근을 허용합니다.</p>
        <form action={loginAction} className="mt-6 space-y-3">
          <input className="w-full rounded-lg border border-line bg-white p-3 text-sm" placeholder="아이디" />
          <input
            className="w-full rounded-lg border border-line bg-white p-3 text-sm"
            placeholder="비밀번호"
            type="password"
          />
          <button className="w-full rounded-lg bg-black px-4 py-2 text-sm text-white">로그인</button>
        </form>
        <Link href="/signup" className="mt-4 inline-block text-sm text-muted underline">
          계정이 없나요? 회원가입
        </Link>
      </section>
    </main>
  );
}
