import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({
  id: z.string().uuid(),
  choice: z.string().trim().min(1).max(300),
});

const WINDOW_MS = 2 * 60 * 60 * 1000;

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });

  const supabase = getSupabaseAdmin();
  const { data: lead } = await supabase
    .from("leads")
    .select("id, message, created_at")
    .eq("id", parsed.data.id)
    .single();
  if (!lead || Date.now() - new Date(lead.created_at).getTime() > WINDOW_MS) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const message = [lead.message, `Customer picked: ${parsed.data.choice}`].filter(Boolean).join("\n");
  const { error } = await supabase.from("leads").update({ message }).eq("id", lead.id);
  if (error) {
    console.error("[leads/choice] update failed", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
