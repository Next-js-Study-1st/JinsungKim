import { posts } from "@/lib/mock-data";
import Image from "next/image";
import Link from "next/link";

export default function ExplorePage() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {posts.map((post) => (
        <Link key={post.id} href={`/post/${post.id}`} scroll={false} className="relative block aspect-square">
          <Image src={post.image} alt={post.content} fill className="rounded-lg object-cover" />
        </Link>
      ))}
    </div>
  );
}
