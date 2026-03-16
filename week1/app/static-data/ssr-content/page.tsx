import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  description: string;
};

async function getPosts(): Promise<Post[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `포스트 ${i + 1}`,
    description: `이 설명은 서버에서 렌더링된 HTML에 포함되어 바로 표시됩니다.`,
  }));
}

export default async function SSRPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen p-8 bg-zinc-50">
      <nav className="mb-6">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeftIcon className="w-4 h-4"/>홈으로 돌아가기
        </Link>
      </nav>

      <h1 className="text-2xl font-bold mb-4">SSR 블로그 목록</h1>
      <p className="mb-6 text-gray-600">
        서버가 데이터를 준비한 뒤 HTML에 포함해서 보내므로 첫 화면에 목록이 바로 보입니다.
      </p>

      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="rounded-lg border bg-white p-4">
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-sm text-gray-600">{post.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}