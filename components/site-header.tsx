"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const menuItems = [
  { href: "/", label: "Home" },
  { href: "/steam", label: "Steam Deals" },
  { href: "/lineage-classic", label: "Lineage Classic" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line-color)] bg-[color:var(--bg-primary)]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10">
        <div className="flex items-center gap-6">
          <Link className="text-lg font-semibold tracking-[0.08em]" href="/">
            LOOTWISE
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {menuItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-ink text-white dark:bg-white dark:text-ink"
                      : "text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            className={`hidden h-10 items-center rounded-2xl px-4 text-sm font-semibold transition sm:inline-flex ${
              pathname === "/auth"
                ? "bg-ink text-white dark:bg-white dark:text-ink"
                : "border border-[var(--line-color)] text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
            }`}
            href="/auth"
          >
            로그인
          </Link>
          <div className="hidden text-right md:block">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Theme</p>
            <p className="text-sm font-medium">Light / Dark</p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
