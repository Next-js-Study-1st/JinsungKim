import Image from "next/image";
import Link from "next/link";
import { Post, users } from "@/lib/mock-data";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const author = users.find((user) => user.username === post.author);

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center gap-3 border-b border-line p-4">
        <div className="relative h-9 w-9 overflow-hidden rounded-full">
          <Image src={author?.profileImage ?? post.image} alt={post.author} fill className="object-cover" />
        </div>
        <Link href={`/user/${post.author}`} className="font-semibold hover:underline">
          {post.author}
        </Link>
      </div>
      <Link href={`/post/${post.id}`} scroll={false} className="block">
        <div className="relative h-72 w-full">
          <Image src={post.image} alt={post.content} fill className="object-cover" />
        </div>
      </Link>
      <div className="space-y-2 p-4">
        <p className="text-sm">
          <span className="font-semibold">{post.author}</span> {post.content}
        </p>
        <p className="text-sm text-muted">좋아요 {post.likes}개</p>
        <Link href={`/post/${post.id}`} scroll={false} className="text-sm font-medium hover:underline">
          게시글 자세히 보기
        </Link>
      </div>
    </article>
  );
}
