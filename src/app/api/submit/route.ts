import { z } from "zod";
import { saveSubmission, uploadFile, type Submission, type SubmissionType } from "@/lib/server/store";
import { notify } from "@/lib/server/notify";
import { clientIp, rateLimit } from "@/lib/server/security";

const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED = /\.(pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|txt|zip)$/i;

const str = (max = 200) => z.string().trim().max(max).optional().or(z.literal(""));
const email = z.string().trim().email("Please enter a valid email address.").max(200);
const name = z.string().trim().min(2, "Please enter your name.").max(120);

const schemas: Record<Exclude<SubmissionType, "chat">, z.ZodTypeAny> = {
  contact: z.object({ name, email, phone: str(40), company: str(), service: str(), country: str(80), message: z.string().trim().min(5, "Please add a short message.").max(5000), source: str(80) }),
  quote: z.object({ name, email, phone: str(40), company: str(), service: z.string().min(2).max(500), stage: str(), budget: str(), timeline: str(), message: z.string().trim().min(5).max(5000) }),
  meeting: z.object({ name, email, company: str(), service: str(), message: z.string().trim().min(2).max(3000), meetingAt: z.string().datetime(), timezone: str(80), meetingLocal: str(120) }),
  application: z.object({ name, email, phone: z.string().trim().min(5).max(40), role: z.string().min(2).max(200), country: str(120), linkedin: str(300), portfolio: str(300), university: str(), status: str(), experience: str(), salary: str(80), message: z.string().trim().min(5).max(5000) }),
  newsletter: z.object({ email }),
};

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`submit:${ip}`)) {
    return Response.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without storing them
  if (String(fd.get("company_website") ?? "")) return Response.json({ ok: true });

  const type = String(fd.get("type") ?? "") as Exclude<SubmissionType, "chat">;
  const schema = schemas[type];
  if (!schema) return Response.json({ error: "Unknown form." }, { status: 400 });

  const raw: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === "string" && k !== "type" && k !== "company_website" && k !== "consent") raw[k] = v;

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? "Please check the form.";
    return Response.json({ error: msg }, { status: 422 });
  }

  const files = fd.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (files.length > 5) return Response.json({ error: "Please attach up to 5 files." }, { status: 422 });
  for (const f of files) {
    if (f.size > MAX_FILE) return Response.json({ error: `${f.name} is larger than 5MB.` }, { status: 422 });
    if (!ALLOWED.test(f.name)) return Response.json({ error: `${f.name}: file type not allowed.` }, { status: 422 });
  }
  if (type === "application" && files.length === 0) {
    return Response.json({ error: "Please attach your CV." }, { status: 422 });
  }

  const data = parsed.data as Record<string, string>;
  const { name: n, email: e, ...rest } = data;
  const base = {
    type,
    name: n ?? null,
    email: e ?? null,
    data: Object.fromEntries(Object.entries(rest).filter(([, v]) => v)),
  };
  let row: Submission;
  try {
    const stored = await Promise.all(
      files.map(async (f) => ({ name: f.name, size: f.size, path: await uploadFile(f, type) })),
    );
    row = await saveSubmission({ ...base, files: stored });
  } catch (err) {
    // Storage problems must never lose a lead: keep going so it is still emailed.
    console.error("Submission storage failed", err);
    row = { ...base, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "new", files: files.map((f) => ({ name: f.name, size: f.size })) };
  }
  const emailed = await notify(row);
  return Response.json({ ok: true, id: row.id, emailed });
}
