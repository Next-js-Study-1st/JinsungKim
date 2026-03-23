export default function CreatePage() {
  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="text-xl font-bold">새 게시글 만들기</h2>
      <p className="mt-2 text-sm text-muted">mock UI 화면입니다.</p>
      <form className="mt-4 space-y-3">
        <textarea
          className="h-32 w-full rounded-lg border border-line bg-white p-3 text-sm"
          placeholder="무슨 생각을 하고 있나요?"
        />
        <input className="w-full rounded-lg border border-line bg-white p-3 text-sm" placeholder="이미지 URL" />
        <button type="button" className="rounded-lg bg-black px-4 py-2 text-sm text-white">
          게시하기
        </button>
      </form>
    </section>
  );
}
