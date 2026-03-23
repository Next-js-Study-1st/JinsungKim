"use client";

export default function MainError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
      <h2 className="text-lg font-bold text-red-700">페이지를 불러오는 중 오류가 발생했습니다.</h2>
      <p className="mt-2 text-sm text-red-600">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 rounded-lg bg-red-600 px-3 py-2 text-sm text-white"
      >
        다시 시도
      </button>
    </div>
  );
}
