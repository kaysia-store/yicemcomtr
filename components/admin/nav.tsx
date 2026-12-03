"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useOrdersLive } from "@/components/admin/orders-live-context";

const menuPaths = ["/admin/products", "/admin/categories", "/admin/prices", "/admin/photos"];

const items = [
  {
    href: "/admin",
    label: "Genel",
    icon: HomeIcon,
    active: (pathname: string) => pathname === "/admin",
  },
  {
    href: "/admin/orders",
    label: "Siparişler",
    icon: OrdersIcon,
    active: (pathname: string) => pathname.startsWith("/admin/orders"),
  },
  {
    href: "/admin/products",
    label: "Ürünler",
    icon: ProductsIcon,
    active: (pathname: string) => menuPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`)),
  },
  {
    href: "/admin/languages",
    label: "Diller",
    icon: LanguagesIcon,
    active: (pathname: string) => pathname.startsWith("/admin/languages"),
  },
  {
    href: "/admin/settings",
    label: "Ayarlar",
    icon: SettingsIcon,
    active: (pathname: string) => pathname.startsWith("/admin/settings") || pathname.startsWith("/admin/qr"),
  },
];

export function AdminNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const { newCount } = useOrdersLive();

  return (
    <nav
      className={
        compact
          ? "no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 md:grid md:justify-items-center md:gap-1 md:overflow-visible md:px-2"
          : "no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 md:grid md:gap-1 md:overflow-visible"
      }
    >
      {items.map((item) => {
        const active = item.active(pathname);
        const Icon = item.icon;
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={
              active
                ? `rounded-full bg-accent px-3 py-2 text-sm whitespace-nowrap text-white${compact ? " md:grid md:size-11 md:place-items-center md:px-0" : ""}`
                : `rounded-full px-3 py-2 text-sm whitespace-nowrap text-ink hover:bg-paper${compact ? " md:grid md:size-11 md:place-items-center md:px-0" : ""}`
            }
            href={item.href}
            key={item.href}
            title={item.label}
          >
            <span className="relative inline-flex items-center gap-2">
              <Icon className="hidden size-5 shrink-0 md:block" />
              <span className={compact ? "md:sr-only" : undefined}>{item.label}</span>
              {item.href === "/admin/orders" && newCount > 0 ? (
                <span
                  className={
                    active
                      ? `rounded-full bg-white/20 px-1.5 text-[11px]${compact ? " md:absolute md:-top-1 md:-right-1 md:px-1" : ""}`
                      : `rounded-full bg-accent px-1.5 text-[11px] text-white${compact ? " md:absolute md:-top-1 md:-right-1 md:px-1" : ""}`
                  }
                >
                  {newCount}
                </span>
              ) : null}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function IconSvg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <IconSvg className={className}>
      <path d="M4 10.5 12 4l8 6.5V20H4Z" />
      <path d="M10 20v-6h4v6" />
    </IconSvg>
  );
}

function OrdersIcon({ className }: { className?: string }) {
  return (
    <IconSvg className={className}>
      <path d="M8 3h8l1 2H7l1-2Z" />
      <path d="M7 5h10v16l-2-1.2-2 1.2-2-1.2L9 21l-2-1.2V5Z" />
      <path d="M10 10h4M10 14h4" />
    </IconSvg>
  );
}

function ProductsIcon({ className }: { className?: string }) {
  return (
    <IconSvg className={className}>
      <rect height="6.5" rx="1.2" width="6.5" x="4" y="4" />
      <rect height="6.5" rx="1.2" width="6.5" x="13.5" y="4" />
      <rect height="6.5" rx="1.2" width="6.5" x="4" y="13.5" />
      <rect height="6.5" rx="1.2" width="6.5" x="13.5" y="13.5" />
    </IconSvg>
  );
}

function LanguagesIcon({ className }: { className?: string }) {
  return (
    <IconSvg className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16" />
      <path d="M12 4c2.4 2.6 2.4 13.4 0 16" />
      <path d="M12 4c-2.4 2.6-2.4 13.4 0 16" />
    </IconSvg>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <IconSvg className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" />
    </IconSvg>
  );
}
