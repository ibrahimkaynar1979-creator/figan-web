import { neon } from "@neondatabase/serverless";
import { createCipheriv, createDecipheriv, createHmac, createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const COOKIE = "22y_application_admin_v12";
export const STATES = ["Yeni","İncelemede","Teklif hazırlanıyor","Teklif gönderildi","Tamamlandı","Olumsuz"] as const;
export const PAYMENTS = ["Belirlenmedi","Bekleniyor","Kısmi ödeme","Ödendi"] as const;
export const SERVICES = ["Editörlük & redaksiyon","Mizanpaj & kapak","Basılı kitap & dağıtım","E-kitap / 22 Reader","Sesli kitap / 22 Audio","Yazar sitesi","Dijital dağıtım","Çeviri"];
export const MAX_FILE = 2 * 1024 * 1024;
export function configured(){return !!process.env.DATABASE_URL && /^[a-f0-9]{64}$/i.test(process.env.PUBLISHING_APPLICATION_SECRET_V12 ?? "") && !!process.env.AUDIOBOOK_ADMIN_PIN;}
function key(){if(!configured())throw Error("Configuration missing");return Buffer.from(process.env.PUBLISHING_APPLICATION_SECRET_V12!,"hex");}
function derive(purpose:string){return createHmac("sha256", key()).update(purpose).digest();}
export function sql(){if(!configured())throw Error("Configuration missing");return neon(process.env.DATABASE_URL!);}
export async function init(){
 const db=sql();
 await db`CREATE TABLE IF NOT EXISTS publishing_applications_v12 (id uuid PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(), payload text NOT NULL, manuscript text, state text NOT NULL DEFAULT 'Yeni', details text, updated_at timestamptz NOT NULL DEFAULT now())`;
 await db`CREATE TABLE IF NOT EXISTS publishing_rate_v12 (rate_key text PRIMARY KEY, hits int NOT NULL, expires_at timestamptz NOT NULL)`;
 return db;
}
export async function allow(request:Request, purpose:string, limit:number, minutes:number){
 const db=sql(), ip=request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
 const id=createHmac("sha256",derive("rate")).update(purpose+":"+ip).digest("hex");
 const rows=await db`INSERT INTO publishing_rate_v12(rate_key,hits,expires_at) VALUES (${id},1,now()+(${minutes} * interval '1 minute')) ON CONFLICT(rate_key) DO UPDATE SET hits=CASE WHEN publishing_rate_v12.expires_at<now() THEN 1 ELSE publishing_rate_v12.hits+1 END,expires_at=CASE WHEN publishing_rate_v12.expires_at<now() THEN now()+(${minutes} * interval '1 minute') ELSE publishing_rate_v12.expires_at END RETURNING hits`;
 return Number(rows[0]?.hits)<=limit;
}
export function encrypt(value:Buffer){const iv=randomBytes(12),c=createCipheriv("aes-256-gcm",derive("encrypted-record"),iv);const body=Buffer.concat([c.update(value),c.final()]);return Buffer.concat([iv,c.getAuthTag(),body]).toString("base64");}
export function decrypt(value:string){const b=Buffer.from(value,"base64");const d=createDecipheriv("aes-256-gcm",derive("encrypted-record"),b.subarray(0,12));d.setAuthTag(b.subarray(12,28));return Buffer.concat([d.update(b.subarray(28)),d.final()]);}
export function seal(value:unknown){return encrypt(Buffer.from(JSON.stringify(value),"utf8"));}
export function unseal(value:string){return JSON.parse(decrypt(value).toString("utf8")) as Record<string,unknown>;}
export function sameOrigin(req:Request){const o=req.headers.get("origin");return !!o && o===new URL(req.url).origin;}
function compare(a:string,b:string){return timingSafeEqual(createHash("sha256").update(a).digest(),createHash("sha256").update(b).digest());}
export function pinValid(pin:string){return configured() && compare(pin,process.env.AUDIOBOOK_ADMIN_PIN!);}
function sign(value:string){return createHmac("sha256",derive("administrator-session")).update(value).update(process.env.AUDIOBOOK_ADMIN_PIN!).digest("hex");}
export function issueSession(){const value=String(Date.now()+8*3600*1000)+"."+randomBytes(16).toString("hex");return value+"."+sign(value);}
export function authorized(req:Request){if(!configured())return false;const token=(req.headers.get("cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);if(!token)return false;const [expiry,nonce,sig,...rest]=token.split(".");return !rest.length&&!!nonce&&!!sig&&/^\d{13}$/.test(expiry)&&Number(expiry)>Date.now()&&compare(sig,sign(expiry+"."+nonce));}
export function sessionCookie(value:string,age:number){return COOKIE+"="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+age;}
export const NO_CACHE={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
export function reply(data:unknown,status=200,headers:Record<string,string>={}){return Response.json(data,{status,headers:{...NO_CACHE,...headers}});}
export function validId(id:unknown):id is string{return typeof id==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id);}
