"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/admin/products", label: "Liste" },
  { href: "/admin/categories", label: "Kategoriler" },
  { href: "/admin/prices", label: "Fiyatlar" },
  { href: "/admin/photos", label: "Görseller" },
  { href: "/admin/extras", label: "Ek seçenekler" },
];

export function MenuSectionNav() {
  const pathname = usePathname();

  return (
    <div className="no-scrollbar mb-6 flex gap-1 overflow-x-auto rounded-full border border-line bg-card p-1">
      {tabs.map((tab) => {
        const active =
          tab.href === "/admin/products"
            ? pathname === "/admin/products" || pathname.startsWith("/admin/products/")
            : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "shrink-0 rounded-full bg-accent px-3 py-1.5 text-sm whitespace-nowrap text-white"
                : "shrink-0 rounded-full px-3 py-1.5 text-sm whitespace-nowrap text-ink hover:bg-paper"
            }
            href={tab.href}
            key={tab.href}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
