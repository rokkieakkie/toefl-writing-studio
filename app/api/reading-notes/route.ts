import { getChatGPTUser } from "../../chatgpt-auth";

export const dynamic = "force-dynamic";

const MAX_LENGTH = 20000;
const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

// Notes belong to the signed-in account, so nobody else can read them.
async function open(id: unknown) {
  const user = await getChatGPTUser();
  if (!user) return { error: reply({ error: "sign-in required" }, 401) };
  if (typeof id !== "string" || !/^[\w-]{1,60}$/.test(id)) return { error: reply({ error: "invalid id" }, 400) };
  // Loaded on demand: the build check imports this worker in Node, where cloudflare: modules do not exist.
  const { getDb } = await import("../../../db");
  const db = getDb().$client;
  await db.prepare(`CREATE TABLE IF NOT EXISTS reading_notes (
    email TEXT NOT NULL, note_id TEXT NOT NULL, text TEXT NOT NULL, version INTEGER NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (email, note_id))`).run();
  const email = user.email.toLowerCase();
  const read = async () => await db.prepare("SELECT text, version FROM reading_notes WHERE email = ? AND note_id = ?")
    .bind(email, id).first<{ text: string; version: number }>() ?? { text: "", version: 0 };
  return { db, email, id, read };
}

export async function GET(request: Request) {
  try {
    const note = await open(new URL(request.url).searchParams.get("id"));
    return note.error ?? reply(await note.read());
  } catch (error) {
    console.error("reading-notes", error);
    return reply({ error: "storage unavailable" }, 503);
  }
}

export async function PUT(request: Request) {
  const body = await request.json().catch(() => null) as { id?: unknown; text?: unknown; version?: unknown } | null;
  if (!body || typeof body.text !== "string" || body.text.length > MAX_LENGTH || !Number.isInteger(body.version))
    return reply({ error: "invalid note" }, 400);
  try {
    const note = await open(body.id);
    if (note.error) return note.error;
    // Only replace the version this device last saw; otherwise return the newer note.
    const saved = await note.db.prepare(`INSERT INTO reading_notes (email, note_id, text, version) VALUES (?1, ?2, ?3, ?4 + 1)
      ON CONFLICT (email, note_id) DO UPDATE SET text = excluded.text, version = excluded.version, updated_at = CURRENT_TIMESTAMP
      WHERE reading_notes.version = ?4 RETURNING version`)
      .bind(note.email, note.id, body.text, body.version).first<{ version: number }>();
    return saved ? reply(saved) : reply(await note.read(), 409);
  } catch (error) {
    console.error("reading-notes", error);
    return reply({ error: "storage unavailable" }, 503);
  }
}
