"use client";

import { useState, type ReactNode } from "react";

type CollapsibleSectionProps = {
  title: string;
  summary?: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

export function CollapsibleSection({
  title,
  summary,
  defaultOpen = false,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/[0.02]"
      >
        <div className="min-w-0">
          <p className="label">{title}</p>
          {summary && !open && (
            <p className="mt-1 truncate text-sm text-neutral-400">{summary}</p>
          )}
        </div>
        <span className="shrink-0 text-lg leading-none text-neutral-500">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="border-t border-white/[0.06] px-4 py-4">{children}</div>
      )}
    </section>
  );
}
