"use client";

import { useState } from "react";

export default function BrandLogo({ name, logoUrl }) {
  const [failed, setFailed] = useState(!logoUrl);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-black/10 bg-white px-2 text-center shadow-sm">
        <span className="text-xs font-semibold tracking-tight text-ink/70 sm:text-sm">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoUrl}
        alt={name}
        className="max-h-7 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 sm:max-h-8"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
