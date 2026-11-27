import "server-only";
import { promises as fs } from "fs";
import path from "path";
import os from "os";

/**
 * Submission storage.
 * - If SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set → stored in Supabase (table `submissions`,
 *   files in storage bucket `uploads`). See supabase/schema.sql.
 * - Otherwise → stored in a local JSON file (fine for development / demos; on serverless hosts
 *   it is temporary, so configure Supabase for production).
 */

export type SubmissionType = "contact" | "quote" | "meeting" | "application" | "newsletter" | "chat";
export type Status = "new" | "in_progress" | "closed";

export type Submission = {
  id: string;
  created_at: string;
  type: SubmissionType;
  status: Status;
  name: string | null;
  email: string | null;
  data: Record<string, string>;
  files: { name: string; size: number; path?: string }[];
};

const SB_URL = process.env.SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const usingSupabase = Boolean(SB_URL && SB_KEY);

const LOCAL_FILE = path.join(process.env.VERCEL ? os.tmpdir() : process.cwd(), ".data", "submissions.json");

async function readLocal(): Promise<Submission[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
  } catch {
    return [];
  }
}
async function writeLocal(rows: Submission[]) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(rows, null, 2));
}

async function sb(pathname: string, init: RequestInit = {}) {
  const res = await fetch(`${SB_URL}${pathname}`, {
    ...init,
    headers: {
      apikey: SB_KEY!,
      Authorization: `Bearer ${SB_KEY}`,
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res;
}

export async function uploadFile(file: File, folder: string): Promise<string | undefined> {
  if (!usingSupabase) return undefined;
  const safe = file.name.replace(/[^\w.\-]+/g, "_");
  const key = `${folder}/${Date.now()}-${safe}`;
  await sb(`/storage/v1/object/uploads/${key}`, {
    method: "POST",
    headers: { "Content-Type": file.type || "application/octet-stream" },
    body: Buffer.from(await file.arrayBuffer()),
  });
  return key;
}

export async function saveSubmission(s: Omit<Submission, "id" | "created_at" | "status">): Promise<Submission> {
  const row: Submission = { ...s, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "new" };
  if (usingSupabase) {
    await sb("/rest/v1/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
  } else {
    const rows = await readLocal();
    rows.unshift(row);
    await writeLocal(rows.slice(0, 2000));
  }
  return row;
}

export async function listSubmissions(): Promise<Submission[]> {
  if (usingSupabase) {
    const res = await sb("/rest/v1/submissions?select=*&order=created_at.desc&limit=1000");
    return res.json();
  }
  return readLocal();
}

export async function updateStatus(id: string, status: Status) {
  if (usingSupabase) {
    await sb(`/rest/v1/submissions?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ status }),
    });
    return;
  }
  const rows = await readLocal();
  const r = rows.find((x) => x.id === id);
  if (r) r.status = status;
  await writeLocal(rows);
}

export async function deleteSubmission(id: string) {
  if (usingSupabase) {
    await sb(`/rest/v1/submissions?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
    return;
  }
  await writeLocal((await readLocal()).filter((x) => x.id !== id));
}

export async function signedFileUrl(p: string): Promise<string | null> {
  if (!usingSupabase) return null;
  const res = await sb(`/storage/v1/object/sign/uploads/${p}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ expiresIn: 600 }),
  });
  const j = await res.json();
  return j.signedURL ? `${SB_URL}/storage/v1${j.signedURL}` : null;
}
