import { cookies } from "next/headers";
import { z } from "zod";
import { deleteSubmission, listSubmissions, signedFileUrl, updateStatus, usingSupabase } from "@/lib/server/store";
import { verifySession } from "@/lib/server/security";

async function authed() {
  return verifySession((await cookies()).get("exo_admin")?.value);
}

export async function GET(req: Request) {
  if (!(await authed())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const file = new URL(req.url).searchParams.get("file");
  if (file) {
    const url = await signedFileUrl(file);
    return url ? Response.redirect(url, 302) : Response.json({ error: "File storage not configured." }, { status: 404 });
  }
  const rows = await listSubmissions();
  return Response.json({ rows, storage: usingSupabase ? "supabase" : "local" });
}

const patch = z.object({ id: z.string().min(1), status: z.enum(["new", "in_progress", "closed"]) });

export async function PATCH(req: Request) {
  if (!(await authed())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const p = patch.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  await updateStatus(p.data.id, p.data.status);
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await authed())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
  await deleteSubmission(id);
  return Response.json({ ok: true });
}
