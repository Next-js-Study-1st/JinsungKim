import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-line bg-card p-8 text-center">
        <h1 className="text-3xl font-bold">Wiystagram</h1>
        <p className="mt-3 text-sm text-muted">
          Next.js App Router 라우팅 구조를 학습하기 위한 인스타 스타일 예제입니다.
        </p>
        <div className="mt-6 grid gap-3">
          <Link href="/login" className="rounded-lg bg-black px-4 py-2 text-sm text-white">
            로그인
          </Link>
          <Link href="/signup" className="rounded-lg border border-line px-4 py-2 text-sm">
            회원가입
          </Link>
        </div>
      </section>
    </main>
  );
}
