import { messagesFor } from "@/lib/messages";

export function MenuHold({ locale }: { locale: string }) {
  const copy = messagesFor(locale).Menu;

  return (
    <div className="menu-root grid min-h-dvh place-items-center px-6 py-10">
      <div className="menu-header w-full max-w-sm rounded-3xl px-8 py-12 text-center text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="mx-auto h-16 w-auto" src="/yicem-logo.png" />
        <p className="mt-6 font-serif text-3xl leading-tight">{copy.maintenanceTitle}</p>
        <p className="mt-3 text-sm leading-6 text-white/90">{copy.maintenanceBody}</p>
      </div>
    </div>
  );
}
