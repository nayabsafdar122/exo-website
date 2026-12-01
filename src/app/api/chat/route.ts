import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { fallbackReply, systemPrompt } from "@/lib/server/knowledge";
import { clientIp, rateLimit } from "@/lib/server/security";
import { saveSubmission } from "@/lib/server/store";
import { notify } from "@/lib/server/notify";

const body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

const encoder = new TextEncoder();

/** Streams a string token-by-token so the offline engine feels like a live AI. */
function streamText(text: string) {
  return new ReadableStream({
    async start(controller) {
      const parts = text.split(/(\s+)/);
      for (const p of parts) {
        controller.enqueue(encoder.encode(p));
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.close();
    },
  });
}

const baseHeaders = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };

export async function POST(req: Request) {
  if (!rateLimit(`chat:${clientIp(req)}`, 40, 10 * 60 * 1000)) {
    return new Response(streamText("You're sending messages quickly — please wait a moment and try again."), { headers: baseHeaders });
  }
  const parsed = body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });

  const messages = parsed.data.messages;
  const last = messages[messages.length - 1].content;

  // Automation: capture leads that share contact details in chat
  const email = last.match(/[\w.+-]+@[\w-]+\.[\w.]+/)?.[0];
  const phone = last.match(/\+?\d[\d\s-]{8,}\d/)?.[0];
  // Tells the browser whether this lead still needs emailing (see src/lib/email-relay.ts)
  let lead: "none" | "captured" | "emailed" = "none";
  if (email || phone) {
    lead = "captured";
    try {
      const row = await saveSubmission({
        type: "chat",
        name: null,
        email: email ?? null,
        data: { phone: phone ?? "", transcript: messages.map((m) => `${m.role === "user" ? "Visitor" : "EXO"}: ${m.content}`).join("\n").slice(-4000) },
        files: [],
      });
      if (await notify(row)) lead = "emailed";
    } catch (e) {
      console.error("chat lead save failed", e);
    }
  }

  const headers = { ...baseHeaders, "X-Exo-Lead": lead };
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response(streamText(fallbackReply(last)), { headers });

  try {
    const client = new Anthropic({ apiKey: key });
    const stream = client.messages.stream({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
      max_tokens: 500,
      system: systemPrompt(),
      messages,
    });
    const out = new ReadableStream({
      async start(controller) {
        try {
          for await (const ev of stream) {
            if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") {
              controller.enqueue(encoder.encode(ev.delta.text));
            }
          }
        } catch (e) {
          console.error("chat stream error", e);
          controller.enqueue(encoder.encode("\n\nSorry — I hit a snag. " + fallbackReply(last)));
        }
        controller.close();
      },
    });
    return new Response(out, { headers });
  } catch (e) {
    console.error("chat error", e);
    return new Response(streamText(fallbackReply(last)), { headers });
  }
}
