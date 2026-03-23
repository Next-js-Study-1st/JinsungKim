import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-line bg-card p-8 text-center">
        <h1 className="text-2xl font-bold">404</h1>
        <p className="mt-2 text-muted">요청한 페이지를 찾을 수 없습니다.</p>
        <Link
          href="/feed"
          className="mt-6 inline-block rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          피드로 이동
        </Link>
      </section>
    </main>
  );
}
