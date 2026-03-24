type FollowingPageProps = {
  params: Promise<{ username: string }>;
};

export default async function FollowingPage({ params }: FollowingPageProps) {
  const { username } = await params;
  const following = ["dev_anna", "junho", "frontend_lee"];

  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="text-xl font-bold">@{username}의 팔로잉</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {following.map((item) => (
          <li key={item} className="rounded-lg bg-zinc-100 p-2">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
