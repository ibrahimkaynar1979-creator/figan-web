import { neon } from "@neondatabase/serverless";
import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const reply = (data: object, status = 200) => NextResponse.json(data, {status, headers:{"Cache-Control":"no-store"}});

export async function GET() {
  if (!process.env.DATABASE_URL) return reply({available:false}, 503);
  try {
    await neon(process.env.DATABASE_URL)`SELECT 1`;
    return reply({available:true});
  } catch { return reply({available:false}, 503); }
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) return reply({success:false},400);
  const origin = req.headers.get("origin");
  if (origin !== new URL(req.url).origin) return reply({success:false},403);
  if (Number(req.headers.get("content-length") || 0)>4096) return reply({success:false},400);
  let body: {email?:unknown; consent?:unknown; website?:unknown};
  try {
    const raw = await req.text();
    if (raw.length>4096) return reply({success:false},400);
    body = JSON.parse(raw);
    if (!body || typeof body!=="object") return reply({success:false},400);
  } catch { return reply({success:false},400); }
  if (body.website) return reply({success:false},400);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (body.consent!==true || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({success:false},400);
  const url = process.env.DATABASE_URL;
  if (!url) return reply({success:false},503);
  try {
    const sql = neon(url);
    await sql`CREATE TABLE IF NOT EXISTS figen_newsletter_v1 (email text PRIMARY KEY, consented_at timestamptz NOT NULL DEFAULT now())`;
    await sql`CREATE TABLE IF NOT EXISTS figen_newsletter_rate_v1 (bucket text PRIMARY KEY, requests integer NOT NULL, expires_at timestamptz NOT NULL)`;
    const hour = Math.floor(Date.now()/3600000);
    const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const key = createHmac("sha256", url).update("figen-newsletter:"+hour+":"+ip).digest("hex");
    await sql`DELETE FROM figen_newsletter_rate_v1 WHERE expires_at < now()`;
    const result = await sql`INSERT INTO figen_newsletter_rate_v1 (bucket, requests, expires_at) VALUES (${key},1,now()+interval '2 hours') ON CONFLICT (bucket) DO UPDATE SET requests=figen_newsletter_rate_v1.requests+1 WHERE figen_newsletter_rate_v1.requests<10 RETURNING requests`;
    if (!result.length) return reply({success:false},429);
    await sql`INSERT INTO figen_newsletter_v1 (email) VALUES (${email}) ON CONFLICT (email) DO NOTHING`;
    return reply({success:true});
  } catch { return reply({success:false},503); }
}
