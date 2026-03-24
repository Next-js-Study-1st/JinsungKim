import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommentList } from "@/components/CommentList";
import { posts, users } from "@/lib/mock-data";

type PostDetailPageProps = {
  params: Promise<{ postId: string }>;
};

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { postId } = await params;
  const post = posts.find((item) => item.id === postId);
  if (!post) notFound();

  const author = users.find((user) => user.username === post.author);

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center justify-between border-b border-line p-4">
        <Link href={`/user/${post.author}`} className="font-semibold hover:underline">
          @{post.author}
        </Link>
        <p className="text-sm text-muted">좋아요 {post.likes}개</p>
      </div>
      <div className="relative h-96 w-full">
        <Image src={post.image} alt={post.content} fill className="object-cover" />
      </div>
      <div className="space-y-4 p-4">
        <p>{post.content}</p>
        <p className="text-sm text-muted">{author?.bio}</p>
        <CommentList postId={post.id} />
      </div>
    </article>
  );
}
