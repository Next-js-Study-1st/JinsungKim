type FollowersPageProps = {
  params: Promise<{ username: string }>;
};

export default async function FollowersPage({ params }: FollowersPageProps) {
  const { username } = await params;
  const followers = ["sohee", "minho", "jimin"];

  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="text-xl font-bold">@{username}의 팔로워</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {followers.map((follower) => (
          <li key={follower} className="rounded-lg bg-zinc-100 p-2">
            {follower}
          </li>
        ))}
      </ul>
    </section>
  );
}
