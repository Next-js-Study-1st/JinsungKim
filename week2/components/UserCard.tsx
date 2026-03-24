import Image from "next/image";
import Link from "next/link";
import { User } from "@/lib/mock-data";

type UserCardProps = {
  user: User;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <Link
      href={`/user/${user.username}`}
      className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 hover:bg-zinc-50"
    >
      <div className="relative h-10 w-10 overflow-hidden rounded-full">
        <Image src={user.profileImage} alt={user.username} fill className="object-cover" />
      </div>
      <div>
        <p className="font-semibold">{user.username}</p>
        <p className="text-sm text-muted">{user.bio}</p>
      </div>
    </Link>
  );
}
