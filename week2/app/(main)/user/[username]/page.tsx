import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, users } from "@/lib/mock-data";

type UserPageProps = {
  params: Promise<{ username: string }>;
};

export default async function UserPage({ params }: UserPageProps) {
  const { username } = await params;
  const user = users.find((item) => item.username === username);
  if (!user) notFound();

  const userPosts = posts.filter((post) => post.author === username);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-line bg-card p-5">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full">
            <Image src={user.profileImage} alt={user.username} fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-bold">@{user.username}</h2>
            <p className="text-sm text-muted">{user.bio}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-5 text-sm">
          <Link href={`/user/${user.username}/followers`} className="underline">
            팔로워 120
          </Link>
          <Link href={`/user/${user.username}/following`} className="underline">
            팔로잉 98
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {userPosts.map((post) => (
          <Link key={post.id} href={`/post/${post.id}`} scroll={false} className="relative block aspect-square">
            <Image src={post.image} alt={post.content} fill className="rounded-lg object-cover" />
          </Link>
        ))}
      </div>
    </section>
  );
}
