import {neon} from "@neondatabase/serverless";
import {createHmac} from "node:crypto";
export const runtime="nodejs";
const reply=(data:object,status=200)=>Response.json(data,{status,headers:{"cache-control":"no-store"}});
export async function POST(req:Request){
 if(req.headers.get("origin")!==new URL(req.url).origin||!req.headers.get("content-type")?.includes("application/json"))return reply({ok:false},403);
 if(Number(req.headers.get("content-length")||0)>10000)return reply({ok:false},400);
 let v:Record<string,unknown>;try{const raw=await req.text();if(raw.length>10000)return reply({ok:false},400);v=JSON.parse(raw);if(!v||typeof v!=="object")return reply({ok:false},400)}catch{return reply({ok:false},400)}
 const field=(k:string,n:number)=>typeof v[k]==="string"?(v[k] as string).trim().slice(0,n):"";
 const name=field("name",100),email=field("email",254).toLowerCase(),topic=field("topic",40),part=field("part",120),message=field("message",1600);
 if(v.website||v.consent!==true||!name||!message||!/^\S+@\S+\.\S+$/.test(email)||!["genel","pinhan","symbol","basili","basin","etkinlik","yayincilik","abonelik"].includes(topic))return reply({ok:false},400);
 const url=process.env.DATABASE_URL;if(!url)return reply({ok:false},503);
 try{const sql=neon(url);await sql`CREATE TABLE IF NOT EXISTS figen_contact_v1 (id bigserial PRIMARY KEY, name text NOT NULL, email text NOT NULL, topic text NOT NULL, part text NOT NULL, message text NOT NULL, received_at timestamptz NOT NULL DEFAULT now())`;
 await sql`CREATE TABLE IF NOT EXISTS figen_contact_rate_v1 (bucket text PRIMARY KEY, requests integer NOT NULL, expires_at timestamptz NOT NULL)`;
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown";
 const bucket=createHmac("sha256",url).update("contact:"+Math.floor(Date.now()/3600000)+":"+ip).digest("hex");
 await sql`DELETE FROM figen_contact_rate_v1 WHERE expires_at<now()`;
 const rate=await sql`INSERT INTO figen_contact_rate_v1 VALUES (${bucket},1,now()+interval '2 hours') ON CONFLICT (bucket) DO UPDATE SET requests=figen_contact_rate_v1.requests+1 WHERE figen_contact_rate_v1.requests<5 RETURNING requests`;
 if(!rate.length)return reply({ok:false},429);
 await sql`INSERT INTO figen_contact_v1(name,email,topic,part,message) VALUES (${name},${email},${topic},${part},${message})`;
 return reply({ok:true});
 }catch{return reply({ok:false},503)}
}
