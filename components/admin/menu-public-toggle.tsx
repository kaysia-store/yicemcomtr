"use client";

import { useEffect, useState, useTransition } from "react";
import { setMenuPublicEnabled } from "@/app/admin/actions/orders";

export function MenuPublicToggle({ open, compact = false }: { open: boolean; compact?: boolean }) {
  const [enabled, setEnabled] = useState(open);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    setEnabled(open);
  }, [open]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    setError("");
    startTransition(async () => {
      const result = await setMenuPublicEnabled(next);
      if (!result.ok) {
        setEnabled(!next);
        setError(result.message);
      }
    });
  }

  return (
    <>
      <button
        aria-checked={enabled}
        aria-label={enabled ? "QR menü açık. Kapatmak için dokunun." : "QR menü kapalı. Açmak için dokunun."}
        className={
          compact
            ? "inline-flex h-11 shrink-0 items-center justify-center disabled:opacity-60"
            : "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-card pr-1.5 pl-3 text-sm font-medium disabled:opacity-60"
        }
        disabled={pending}
        onClick={toggle}
        role="switch"
        title={error || (enabled ? "QR menü açık" : "QR menü kapalı")}
        type="button"
      >
        {compact ? null : <span>{enabled ? "Açık" : "Kapalı"}</span>}
        <span
          className={
            enabled
              ? "relative h-6 w-11 rounded-full bg-pine transition-colors"
              : "relative h-6 w-11 rounded-full bg-ink/15 transition-colors"
          }
        >
          <span
            className={
              enabled
                ? "absolute top-0.5 left-5 size-5 rounded-full bg-white shadow-sm transition-[left]"
                : "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-[left]"
            }
          />
        </span>
      </button>
      {error && !compact ? <p className="basis-full text-xs leading-5 text-danger">{error}</p> : null}
    </>
  );
}
