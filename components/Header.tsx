"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Map" },
  { href: "/post", label: "Post" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-2xl font-semibold tracking-wide">
          Wraith Watchers
        </Link>

        <nav className="flex items-center gap-2">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-full px-5 py-2 text-sm font-semibold transition",
                  isActive
                    ? "bg-amber-400 text-black shadow-[0_0_20px_rgba(251,191,36,0.5)]"
                    : "bg-[#1f1f1f] text-white hover:bg-[#2c2c2c]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

