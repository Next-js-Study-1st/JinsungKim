import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

function computeHeavyData() {
  const array: number[] = [];

  for (let i = 0; i < 20000; i++) {
    array.push(i);
  }

  return array;
}

export default function SSRContent() {
  const data = computeHeavyData();

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <nav className="w-full h-30 p-5">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeftIcon className="w-4 h-4" />
          홈으로 돌아가기
        </Link>
        <h1 className="w-full text-center text-2xl font-bold">SSR 페이지</h1>
      </nav>

      <main className="flex flex-col min-h-screen w-full items-center justify-start py-4 gap-4 bg-white dark:bg-black">

        {/* 설명 영역 */}
        <section className="w-full max-w-3xl px-6">
          <h2 className="text-2xl font-bold mb-4">SSR 방식으로 렌더링되는 목록 페이지</h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            SSR에서는 서버가 HTML을 생성한 뒤에야 응답을 보내기 때문에,
            서버에서 복잡한 연산을 수행하면 사용자가 첫 응답을 받기까지의 시간이 길어질 수 있습니다.
          </p>

          <p className="mb-6 text-gray-600 leading-relaxed">
            또한 이러한 연산이 모든 요청마다 반복되면 서버 부하가 커질 수 있습니다.
            사용자 수가 늘어날수록 동일한 연산을 서버가 계속 처리해야 하므로,
            CPU 사용량과 서버 비용이 증가할 수 있다는 점도 SSR의 단점입니다.
          </p>
        </section>

        {/* 데이터 목록 */}
        <div className="grid grid-cols-10 gap-2 p-4">
          {data.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>

      </main>
    </div>
  );
}