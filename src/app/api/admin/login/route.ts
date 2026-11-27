import { cookies } from "next/headers";
import { adminConfigured, checkPassword, clientIp, rateLimit, signSession, verifySession } from "@/lib/server/security";

export async function GET() {
  const token = (await cookies()).get("exo_admin")?.value;
  return Response.json({ authed: verifySession(token), configured: adminConfigured() });
}

export async function POST(req: Request) {
  if (!rateLimit(`login:${clientIp(req)}`, 10, 15 * 60 * 1000)) {
    return Response.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  }
  if (!adminConfigured()) {
    return Response.json({ error: "Set ADMIN_PASSWORD in your environment variables to enable the dashboard." }, { status: 503 });
  }
  const { password } = await req.json().catch(() => ({ password: "" }));
  if (!checkPassword(String(password ?? ""))) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }
  (await cookies()).set("exo_admin", signSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete("exo_admin");
  return Response.json({ ok: true });
}
