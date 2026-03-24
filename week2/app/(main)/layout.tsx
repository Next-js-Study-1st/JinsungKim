import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { UserCard } from "@/components/UserCard";
import { users } from "@/lib/mock-data";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-[220px_1fr_280px]">
      <Sidebar />
      <main className="min-h-screen border-r border-line">
        <Header title="Wiystagram" />
        <div className="mx-auto w-full max-w-2xl p-4">{children}</div>
      </main>
      <aside className="p-4">
        <Header title="추천 사용자" />
        <div className="mt-4 space-y-3">
          {users.map((user) => (
            <UserCard key={user.username} user={user} />
          ))}
        </div>
      </aside>
    </div>
  );
}
