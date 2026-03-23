"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  { href: "/feed", label: "피드" },
  { href: "/explore", label: "탐색" },
  { href: "/notifications", label: "알림" },
  { href: "/bookmarks", label: "북마크" },
  { href: "/create", label: "만들기" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-screen border-r border-line bg-card p-5">
      <div className="mb-8 text-2xl font-bold">Wiystagram</div>
      <nav className="space-y-2">
        {menus.map((menu) => {
          const active = pathname.startsWith(menu.href);
          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`block rounded-lg px-3 py-2 text-sm ${
                active ? "bg-black text-white!" : "hover:bg-zinc-100"
              }`}
            >
              {menu.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-8">
        <Link href="/logout" className="text-sm text-muted underline">
          로그아웃
        </Link>
      </div>
    </aside>
  );
}
