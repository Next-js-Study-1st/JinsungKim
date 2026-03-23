import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommentList } from "@/components/CommentList";
import { Modal } from "@/components/Modal";
import { posts } from "@/lib/mock-data";

type InterceptPostModalProps = {
  params: Promise<{ postId: string }>;
};

export default async function InterceptPostModal({ params }: InterceptPostModalProps) {
  const { postId } = await params;
  const post = posts.find((item) => item.id === postId);
  if (!post) notFound();

  return (
    <Modal>
      <article className="space-y-4">
        <Link href={`/user/${post.author}`} className="text-sm font-semibold underline">
          @{post.author}
        </Link>
        <div className="relative h-80 w-full">
          <Image src={post.image} alt={post.content} fill className="rounded-lg object-cover" />
        </div>
        <p>{post.content}</p>
        <p className="text-sm text-muted">좋아요 {post.likes}개</p>
        <CommentList postId={post.id} />
      </article>
    </Modal>
  );
}
