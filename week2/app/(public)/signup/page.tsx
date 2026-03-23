import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-line bg-card p-8">
        <h1 className="text-2xl font-bold">회원가입</h1>
        <p className="mt-2 text-sm text-muted">실습용 화면입니다. 실제 API는 연결하지 않습니다.</p>
        <form className="mt-6 space-y-3">
          <input className="w-full rounded-lg border border-line bg-white p-3 text-sm" placeholder="아이디" />
          <input className="w-full rounded-lg border border-line bg-white p-3 text-sm" placeholder="이름" />
          <input
            className="w-full rounded-lg border border-line bg-white p-3 text-sm"
            placeholder="비밀번호"
            type="password"
          />
          <button type="button" className="w-full rounded-lg bg-black px-4 py-2 text-sm text-white">
            가입하기
          </button>
        </form>
        <Link href="/login" className="mt-4 inline-block text-sm text-muted underline">
          이미 계정이 있나요? 로그인
        </Link>
      </section>
    </main>
  );
}
