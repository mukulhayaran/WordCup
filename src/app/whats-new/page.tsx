"use client";

import { useRouter } from "next/navigation";
import { BackHeader } from "@/components/BackHeader";
import { UpdateItems } from "@/components/WhatsNew";
import { UPDATES } from "@/lib/whatsNew";

/** Every update, newest first, for anyone who skipped the one-time screen. */
export default function WhatsNewPage() {
  const router = useRouter();
  return (
    <main className="flex-1 flex flex-col w-full max-w-[480px] mx-auto px-4 pt-6 pb-10">
      <BackHeader title="What's new" />
      <div className="mt-4 flex flex-col gap-7">
        {UPDATES.map((u, i) => (
          <section key={u.id} className="rise-in">
            <h2 className="flex items-center gap-2 text-[17px] font-bold text-ink">
              {u.label}
              {i === 0 && <span className="rounded-full bg-correct px-2 py-0.5 text-[12px] text-white">Latest</span>}
            </h2>
            {u.tagline && <p className="text-[15px] text-muted">{u.tagline}</p>}
            <div className="mt-2.5">
              <UpdateItems update={u} onShowMe={(href) => router.push(href)} />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
