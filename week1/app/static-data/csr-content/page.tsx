"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  description: string;
};

function getPosts(): Promise<Post[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        Array.from({ length: 20 }, (_, i) => ({
          id: i + 1,
          title: `포스트 ${i + 1}`,
          description: `이 설명은 클라이언트에서 데이터를 받아온 뒤 렌더링됩니다.`,
        }))
      );
    }, 1200);
  });
}

export default function CSRPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen p-8 bg-zinc-50">
      <nav className="mb-6">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeftIcon className="w-4 h-4"/>홈으로 돌아가기
        </Link>
      </nav>

      <h1 className="text-2xl font-bold mb-4">CSR 블로그 목록</h1>
      <p className="mb-6 text-gray-600">
        첫 HTML에는 목록 데이터가 없고, 클라이언트에서 불러온 뒤 표시됩니다.
      </p>

      {loading ? (
        <p>로딩 중...</p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.id} className="rounded-lg border bg-white p-4">
              <h2 className="font-semibold">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}