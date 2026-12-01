import { NextResponse } from "next/server";
import { z } from "zod";
import { markWhatsNewSeen } from "@/lib/extras";
import { getSessionPlayerId } from "@/lib/session";
import { UPDATE_BY_ID } from "@/lib/whatsNew";

const bodySchema = z.object({ id: z.string().max(60) });

export async function POST(request: Request) {
  const playerId = await getSessionPlayerId();
  if (!playerId) return NextResponse.json({ ok: false, reason: "not_logged_in" }, { status: 401 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !UPDATE_BY_ID.has(parsed.data.id)) {
    return NextResponse.json({ ok: false, reason: "invalid_request" }, { status: 400 });
  }

  await markWhatsNewSeen(playerId, parsed.data.id);
  return NextResponse.json({ ok: true });
}
