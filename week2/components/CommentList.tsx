import { comments } from "@/lib/mock-data";

type CommentListProps = {
  postId: string;
};

export function CommentList({ postId }: CommentListProps) {
  const filteredComments = comments.filter((comment) => comment.postId === postId);

  return (
    <section className="space-y-2">
      <h3 className="font-semibold">댓글</h3>
      {filteredComments.length === 0 ? (
        <p className="text-sm text-muted">아직 댓글이 없습니다.</p>
      ) : (
        filteredComments.map((comment) => (
          <div key={comment.id} className="rounded-lg bg-zinc-100 p-2 text-sm">
            {comment.content}
          </div>
        ))
      )}
    </section>
  );
}
