"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function CSRContent() {
  const [data, setData] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const startTimeRef = useRef(0);

  function computeHeavyData() {
    const array: number[] = [];

    for (let i = 0; i < 20000; i++) {
      array.push(i);
    }

    return array;
  }

  useEffect(() => {
    startTimeRef.current = performance.now();

    const arrayData = computeHeavyData();
    setData(arrayData);
    setLoading(false);
  }, []);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <nav className="w-full h-30 p-5">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeftIcon className="w-4 h-4" />
          홈으로 돌아가기
        </Link>
        <h1 className="w-full text-center text-2xl font-bold">CSR 페이지</h1>
      </nav>

      <main className="flex flex-col min-h-screen w-full items-center justify-start py-4 gap-4 bg-white dark:bg-black">
        <section className="w-full max-w-3xl px-6">
          <h2 className="text-2xl font-bold mb-4">CSR 방식으로 렌더링되는 목록 페이지</h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            이 페이지는 브라우저에서 JavaScript가 실행된 뒤 데이터를 생성하고 화면에 렌더링합니다.
            따라서 초기 HTML에는 목록 데이터가 포함되지 않으며, 클라이언트 연산이 끝난 뒤에야
            실제 콘텐츠가 표시됩니다.
          </p>
        </section>

        {loading ? (
          <div className="animate-spin border-4 border-sky-300 border-t-transparent rounded-full w-10 h-10"></div>
        ) : (
          <div className="grid grid-cols-10 gap-2 p-4">
            {data.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}