import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/mock-data";

export default function FeedPage() {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
