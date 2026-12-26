/**
 * Playtest data from the game Three Banners. The game asks players first and never sends a name.
 *
 * POST adds one match or survey. GET returns everything, as lines of JSON, to whoever holds
 * THREEBANNERS_DATA_KEY; without that variable nobody can read it here. The files live outside
 * the app's own folder so that a new deploy does not wipe them.
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { appendFile, mkdir, readdir, readFile, stat } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_ENTRY = 60_000; // bytes; a nine-hero match is about 14,000
const MAX_FILE = 50_000_000;
const MAX_FILES = 24;
const PER_HOUR = 600;

const folder = () =>
  process.env.THREEBANNERS_DATA_DIR || path.join(homedir(), "threebanners-data");

let hour = -1;
let taken = 0;

type Fields = Record<string, unknown>;
const isFields = (v: unknown): v is Fields =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isCode = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{1,32}$/.test(v);

const MATCH_KEYS = [
  "type", "match", "version", "started", "league", "teams", "bots",
  "finished", "winner", "secs", "rounds", "wins", "heroes",
];
const CHOICES = ["fun", "build", "clear", "length", "foes"];

/** The entry with only what the game sends, or null if it is not one of ours. */
function clean(d: unknown): Fields | null {
  if (!isFields(d) || !isCode(d.match)) return null;
  if (d.type === "survey") {
    if (!isCode(d.tester)) return null;
    const out: Fields = { type: "survey", match: d.match, tester: d.tester };
    for (const k of CHOICES) {
      if (typeof d[k] === "number" && d[k] >= 0 && d[k] <= 5) out[k] = d[k];
    }
    if (typeof d.at === "number") out.at = d.at;
    out.left = d.left === true;
    if (typeof d.comment === "string") out.comment = d.comment.slice(0, 600);
    if (isFields(d.perf) && JSON.stringify(d.perf).length < 1000) out.perf = d.perf;
    return out;
  }
  if (d.type !== "match") return null;
  if (typeof d.league !== "string" || typeof d.finished !== "boolean" || typeof d.secs !== "number") return null;
  if (!Array.isArray(d.rounds) || d.rounds.length > 20) return null;
  if (!Array.isArray(d.heroes) || d.heroes.length > 9) return null;
  const whole = d.heroes.every(
    (h) =>
      isFields(h) && Array.isArray(h.roster) && Array.isArray(h.builds) && isFields(h.skills) &&
      Array.isArray(h.deaths) && typeof h.tester === "string" && typeof h.bot === "boolean",
  );
  if (!whole) return null;
  return Object.fromEntries(MATCH_KEYS.filter((k) => k in d).map((k) => [k, d[k]]));
}

/** The body as text, or null once it is longer than an entry can be. */
async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_ENTRY) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(parts).toString("utf8");
    size += value.length;
    if (size > MAX_ENTRY) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }
}

const say = (status: number) => Response.json({ ok: status === 200 }, { status });

export async function POST(request: Request) {
  // A refusal here makes the game keep the entry and try again later.
  const now = Math.floor(Date.now() / 3_600_000);
  if (now !== hour) {
    hour = now;
    taken = 0;
  }
  if (taken >= PER_HOUR) return say(429);
  taken += 1;

  const text = await readBody(request);
  if (text === null) return say(413);
  let entry: Fields | null = null;
  try {
    entry = clean(JSON.parse(text));
  } catch {}
  if (!entry) return say(400);

  try {
    await mkdir(folder(), { recursive: true, mode: 0o700 });
    const file = path.join(folder(), `playtest-${new Date().toISOString().slice(0, 7)}.jsonl`);
    const size = await stat(file).then((s) => s.size, () => 0);
    if (size > MAX_FILE) return say(507);
    await appendFile(file, JSON.stringify({ ...entry, received: Math.floor(Date.now() / 1000) }) + "\n", { mode: 0o600 });
  } catch (error) {
    console.error("Three Banners data was not saved:", error);
    return say(503);
  }
  return say(200);
}

export async function GET(request: Request) {
  const key = process.env.THREEBANNERS_DATA_KEY;
  if (!key || key.length < 16) return say(404);
  const digest = (s: string) => createHash("sha256").update(s).digest();
  const given = request.headers.get("authorization") ?? "";
  if (!timingSafeEqual(digest(given), digest(`Bearer ${key}`))) return say(401);

  const names = await readdir(folder()).catch(() => [] as string[]);
  const files = names.filter((n) => /^playtest-\d{4}-\d{2}\.jsonl$/.test(n)).sort().slice(-MAX_FILES);
  const texts = await Promise.all(files.map((n) => readFile(path.join(folder(), n), "utf8")));
  return new Response(texts.join(""), {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
