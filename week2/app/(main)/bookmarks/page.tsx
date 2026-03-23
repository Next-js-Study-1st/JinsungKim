import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/mock-data";

export default function BookmarksPage() {
  const bookmarkedPosts = posts.slice(0, 2);

  return (
    <div className="space-y-4">
      {bookmarkedPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
