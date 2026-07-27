"use client";

import { useApp } from "../lib/AppContext";
import Link from "next/link";
import { Home, BookOpen, Star } from "lucide-react";
import { usePathname } from "next/navigation";

export function BottomNav() {
  const { phone } = useApp();
  const pathname = usePathname();

  // Don't show nav on phone login or on language-select
  if (pathname === "/" || pathname.startsWith("/phone")) return null;

  const navItems = [
    { href: "/home", label: "Home", icon: Home },
    { href: "/modules", label: "Modules", icon: BookOpen },
    { href: "/progress", label: "Progress", icon: Star },
  ];

  return (
    <nav
      style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50 }}
      className="flex justify-around items-center bg-[#FAF6F0] border-t border-[#D4C9B8] pb-3 pt-2"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 px-6 py-2 tap-feedback"
            style={{
              color: active ? "#B85C38" : "#8A7B6F",
              fontWeight: active ? 700 : 400,
              minWidth: "72px",
            }}
          >
            <Icon size={26} strokeWidth={active ? 2.5 : 2} />
            <span style={{ fontSize: "13px", lineHeight: 1 }}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}