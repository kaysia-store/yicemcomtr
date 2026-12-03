"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { logout } from "@/app/admin/actions/settings";
import { MenuPublicToggle } from "@/components/admin/menu-public-toggle";
import { AdminNav } from "@/components/admin/nav";

const storageKey = "yicem-admin-rail";

export function AdminShell({
  children,
  label,
  menuPublic,
  signedIn,
}: {
  children: ReactNode;
  label: string;
  menuPublic: boolean;
  signedIn: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem(storageKey) === "1");
  }, []);

  function toggleRail() {
    setCollapsed((current) => {
      const next = !current;
      window.localStorage.setItem(storageKey, next ? "1" : "0");
      return next;
    });
  }

  return (
    <div
      className={
        collapsed
          ? "min-h-screen md:grid md:grid-cols-[4.75rem_minmax(0,1fr)]"
          : "min-h-screen md:grid md:grid-cols-[17.5rem_minmax(0,1fr)]"
      }
    >
      <aside className="sticky top-0 z-30 border-b border-line bg-card md:static md:flex md:h-screen md:flex-col md:overflow-y-auto md:border-r md:border-b-0">
        <div className="px-4 pt-3 pb-2 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <Link className="font-serif text-2xl" href="/admin">
              Yönetim
            </Link>
            {signedIn ? (
              <form action={logout}>
                <button className="text-sm font-medium text-muted" type="submit">
                  Çıkış
                </button>
              </form>
            ) : null}
          </div>
          <p className="mt-1 truncate text-xs text-muted">{label}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-line px-3 text-sm font-medium whitespace-nowrap hover:bg-paper"
              href="https://yicem.com.tr"
              rel="noreferrer"
              target="_blank"
            >
              QR menüye git
            </a>
            <MenuPublicToggle open={menuPublic} />
          </div>
        </div>

        <div className={collapsed ? "hidden md:flex md:flex-col md:items-center md:gap-2 md:px-2 md:pt-3" : "hidden md:block md:px-4 md:py-4"}>
          {collapsed ? (
            <>
              <RailButton expanded={false} onClick={toggleRail} />
              <a
                aria-label="QR menüye git"
                className="grid size-11 place-items-center rounded-full border border-line hover:bg-paper"
                href="https://yicem.com.tr"
                rel="noreferrer"
                target="_blank"
                title="QR menüye git"
              >
                <ExternalIcon />
              </a>
              <MenuPublicToggle compact open={menuPublic} />
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <Link className="font-serif text-2xl" href="/admin">
                  Yönetim
                </Link>
                <RailButton expanded onClick={toggleRail} />
              </div>
              <div className="mt-3 flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-24 w-auto object-contain" src="/karakter.png" />
              </div>
              <p className="mt-2 truncate text-center text-xs text-muted">{label}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-line px-3 text-sm font-medium whitespace-nowrap hover:bg-paper"
                  href="https://yicem.com.tr"
                  rel="noreferrer"
                  target="_blank"
                >
                  QR menüye git
                </a>
                <MenuPublicToggle open={menuPublic} />
              </div>
            </>
          )}
        </div>

        <AdminNav compact={collapsed} />

        {signedIn ? (
          <div className={collapsed ? "mt-auto hidden px-2 py-3 md:flex md:justify-center" : "mt-auto hidden px-3 py-4 md:block"}>
            <form action={logout}>
              <button
                aria-label="Çıkış"
                className={collapsed ? "icon-btn" : "btn btn-secondary w-full"}
                title="Çıkış"
                type="submit"
              >
                {collapsed ? <LogoutIcon /> : "Çıkış"}
              </button>
            </form>
          </div>
        ) : (
          <p className={`px-4 pb-3 text-xs leading-5 text-muted md:mt-auto md:px-3 md:py-4${collapsed ? " md:hidden" : ""}`}>
            Supabase bağlı değil. Düzenlemeler bu bilgisayardaki önizleme dosyasına yazılır.
          </p>
        )}
      </aside>
      <main className="min-w-0 px-4 py-5 md:px-8 md:py-8">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>
    </div>
  );
}

function RailButton({ expanded, onClick }: { expanded: boolean; onClick: () => void }) {
  return (
    <button
      aria-expanded={expanded}
      aria-label={expanded ? "Paneli daralt" : "Paneli genişlet"}
      className="grid size-9 place-items-center rounded-full border border-line text-ink hover:bg-paper"
      onClick={onClick}
      title={expanded ? "Paneli daralt" : "Paneli genişlet"}
      type="button"
    >
      <svg
        aria-hidden="true"
        className={expanded ? "size-4" : "size-4 rotate-180"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
        viewBox="0 0 24 24"
      >
        <path d="M15 6 9 12l6 6" />
      </svg>
    </button>
  );
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
      <path d="M14 5h5v5" />
      <path d="M19 5 10 14" />
      <path d="M17 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
      <path d="M10 7V6a1 1 0 0 1 1-1h8v14h-8a1 1 0 0 1-1-1v-1" />
      <path d="M4 12h11" />
      <path d="m12 9 3 3-3 3" />
    </svg>
  );
}
