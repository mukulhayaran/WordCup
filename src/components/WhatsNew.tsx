"use client";

import type { Update } from "@/lib/whatsNew";

/** One update's list of changes, each with an optional "Show me" button. */
export function UpdateItems({ update, onShowMe }: { update: Update; onShowMe?: (href: string) => void }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {update.items.map((item) => (
        <li key={item.title} className="flex items-center gap-3 rounded-[20px] bg-card px-3.5 py-3 shadow-soft">
          <span className="text-[30px] leading-none" aria-hidden>
            {item.icon}
          </span>
          <span className="min-w-0 flex-1 leading-snug">
            <span className="block text-[16px] font-bold text-ink">{item.title}</span>
            <span className="block text-[14px] text-muted">{item.text}</span>
          </span>
          {item.href && onShowMe && (
            <button
              type="button"
              onClick={() => onShowMe(item.href!)}
              className="shrink-0 rounded-full bg-accent-soft px-3 py-2 text-[14px] font-bold text-correct"
            >
              Show me ›
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Shown once after an update, before playing. */
export function WhatsNewSheet({ update, onClose }: { update: Update; onClose: (href?: string) => void }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-bg fade-in" role="dialog" aria-modal="true" aria-label="What's new">
      <div className="mx-auto flex min-h-full w-full max-w-[480px] flex-col px-5 pt-10 pb-8">
        <div className="text-center">
          <div className="text-[44px] leading-none" aria-hidden>
            ✨
          </div>
          <h1 className="mt-2 text-[34px] font-bold leading-tight text-ink">What&apos;s new</h1>
          {update.tagline && <p className="mt-1 text-[18px] text-muted">{update.tagline}</p>}
        </div>
        <div className="mt-6">
          <UpdateItems update={update} onShowMe={(href) => onClose(href)} />
        </div>
        <button
          type="button"
          onClick={() => onClose()}
          className="mt-auto h-[56px] w-full shrink-0 rounded-full bg-correct text-[19px] font-semibold text-white active:scale-[0.98] transition"
          style={{ marginTop: 28 }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
