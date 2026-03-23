import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col min-h-screen w-full items-center justify-center gap-4 bg-white dark:bg-black">
        <h1 className="text-2xl font-bold">Week 1</h1>
        <h3 className="text-xl font-medium">
          CSR 페이지와 SSR 페이지의
          <br />
          렌더링 경험 직접 비교해보기
        </h3>
        <div className="flex flex-col gap-10 mt-10">
          
          <div className="flex flex-col items-center gap-3">
            <h1 className="text-lg font-medium">복잡한 연산, 사용자 상호작용 중심</h1>
            <div className="flex gap-4 justify-center">
              <Link href="/heavy-computing/csr-content" className="border border-zinc-300 p-4 bg-white hover:bg-zinc-100 rounded-md">CSR</Link>
              <Link href="/heavy-computing/ssr-content" className="border border-zinc-300 p-4 bg-white hover:bg-zinc-100 rounded-md">SSR</Link>
            </div>
            <p className="w-120 text-center text-sm leading-relaxed text-gray-600">
              복잡한 연산이 많이 필요한 경우에는
              <br />
              CSR(Client-Side Rendering) 방식이 더 유리할 수 있습니다.
              <br />
              <br />
              같은 연산을 서버에서 모두 처리하면 서버 응답 시간이 길어지며,
              <br />
              그만큼 TTFB(Time To First Byte)가 증가하게 됩니다.
              <br />
              <br />
              반면 CSR 방식에서는 페이지의 기본 구조를 먼저 보여준 뒤
              <br />
              브라우저에서 연산을 수행하므로,
              <br />
              사용자는 화면을 먼저 확인한 뒤
              <br />
              결과가 점차 업데이트되는 흐름을 경험할 수 있습니다.
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3">
            <h1 className="text-lg font-medium">정적인 데이터, 첫 화면 콘텐츠 전달 중심</h1>
            <div className="flex gap-4 justify-center">
              <Link href="/static-data/csr-content" className="border border-zinc-300 p-4 bg-white hover:bg-zinc-100 rounded-md">CSR</Link>
              <Link href="/static-data/ssr-content" className="border border-zinc-300 p-4 bg-white hover:bg-zinc-100 rounded-md">SSR</Link>
            </div>
            <p className="w-120 text-center text-sm leading-relaxed text-gray-600">
              정적인 데이터를 주로 보여주는 페이지에서는
              <br />
              SSR(Server-Side Rendering) 방식이 더 유리합니다.
              <br />
              <br />
              서버에서 데이터를 미리 준비해 HTML에 포함한 상태로 전달하므로,
              <br />
              사용자는 첫 화면에서 바로 콘텐츠를 확인할 수 있습니다.
              <br />
              <br />
              초기 HTML에 실제 콘텐츠가 담겨 있기 때문에
              <br />
              검색 엔진이 페이지 내용을 더 쉽게 수집할 수 있고,
              <br />
              SEO 측면에서도 장점이 있습니다.
            </p>
          </div>
          
        </div>
      </main>
    </div>
  );
}
