import { connection } from "next/server";
import { Suspense } from "react";
import { AdminShell } from "@/components/admin/shell";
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
      <AdminShell label={label} menuPublic={menuPublic} signedIn={Boolean(getSupabaseEnv())}>
        {children}
      </AdminShell>
    </OrdersLiveProvider>
  );
}
