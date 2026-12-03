import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { logout } from "@/app/admin/actions/settings";
import { MenuPublicToggle } from "@/components/admin/menu-public-toggle";
import { AdminNav } from "@/components/admin/nav";
import { OrdersLiveProvider } from "@/components/admin/orders-live-context";
import { countNewOrders } from "@/lib/admin-orders";
import { purgeExpiredOrderCustomerData } from "@/lib/purge-orders";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}

async function AdminFrame({ children }: { children: React.ReactNode }) {
  await connection();
  let label = "İnceleme modu";
  let menuPublic = true;
  if (getSupabaseEnv()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    label = user?.email ?? "Yönetici";
    const { data, error } = await supabase.from("order_settings").select("menu_public_enabled").eq("id", 1).maybeSingle();
    if (!error && data) menuPublic = data.menu_public_enabled !== false;
  }
  const [newOrders] = await Promise.all([countNewOrders(), purgeExpiredOrderCustomerData()]);

  return (
    <OrdersLiveProvider initialNewCount={newOrders}>
      <div className="min-h-screen md:grid md:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="sticky top-0 z-30 border-b border-line bg-card md:static md:flex md:h-screen md:flex-col md:overflow-y-auto md:border-r md:border-b-0">
          <div className="px-4 pt-3 pb-2 md:py-4">
            <div className="flex items-center justify-between gap-3">
              <Link className="font-serif text-2xl" href="/admin">
                Yönetim
              </Link>
              {getSupabaseEnv() ? (
                <form action={logout} className="md:hidden">
                  <button className="text-sm font-medium text-muted" type="submit">
                    Çıkış
                  </button>
                </form>
              ) : null}
            </div>
            <div className="mt-3 hidden justify-center md:flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="h-24 w-auto object-contain" src="/karakter.png" />
            </div>
            <p className="mt-1 truncate text-xs text-muted md:mt-2 md:text-center">{label}</p>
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
          <AdminNav />
          {getSupabaseEnv() ? (
            <div className="mt-auto hidden px-3 py-4 md:block">
              <form action={logout}>
                <button className="btn btn-secondary w-full" type="submit">
                  Çıkış
                </button>
              </form>
            </div>
          ) : (
            <p className="px-4 pb-3 text-xs leading-5 text-muted md:mt-auto md:px-3 md:py-4">
              Supabase bağlı değil. Düzenlemeler bu bilgisayardaki önizleme dosyasına yazılır.
            </p>
          )}
        </aside>
        <main className="min-w-0 px-4 py-5 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </OrdersLiveProvider>
  );
}
