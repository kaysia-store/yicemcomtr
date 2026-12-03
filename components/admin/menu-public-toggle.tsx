"use client";

import { useState, useTransition } from "react";
import { setMenuPublicEnabled } from "@/app/admin/actions/orders";

export function MenuPublicToggle({ open }: { open: boolean }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function toggle() {
    setError("");
    startTransition(async () => {
      const result = await setMenuPublicEnabled(!open);
      if (!result.ok) setError(result.message);
    });
  }

  return (
    <details className="mt-2 rounded-2xl border border-line bg-paper px-3 py-2">
      <summary className="cursor-pointer list-none text-center text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
        {open ? "QR menü açık" : "QR menü bakımda"}
      </summary>
      <button
        className={open ? "btn btn-secondary mt-2 w-full" : "btn btn-primary mt-2 w-full"}
        disabled={pending}
        onClick={toggle}
        type="button"
      >
        {pending ? "Kaydediliyor…" : open ? "Menüyü kapat" : "Menüyü aç"}
      </button>
      {error ? <p className="mt-2 text-center text-xs leading-5 text-danger">{error}</p> : null}
    </details>
  );
}
