import {neon} from "@neondatabase/serverless";
import {createHash,timingSafeEqual} from "node:crypto";
import {getPanelRepository} from "../../../panel/_server/repository";
import {contentRows,kinds,safeLink,type Content} from "../../../yazarlar/figen-yavuz/worldData";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const reply=(v:object,status=200)=>Response.json(v,{status,headers:{"cache-control":"no-store"}});
function authorized(req:Request){
 const expected=process.env.FIGEN_ADMIN_TOKEN;
 if(!expected||expected.length<24)return false;
 const actual=req.headers.get("authorization")||"";
 return timingSafeEqual(createHash("sha256").update(actual).digest(),createHash("sha256").update("Bearer "+expected).digest());
}
export async function GET(req:Request){
 if(!authorized(req))return reply({ok:false,error:"Yönetim erişimi için güvenli anahtar gerekli."},401);
 if(!process.env.DATABASE_URL)return reply({ok:false,error:"Veritabanı tanımlı değil."},503);
 const sql=neon(process.env.DATABASE_URL);
 try{
 const books=(await getPanelRepository().listBooks()).filter(b=>b.authorSlug==="figen-yavuz").map(b=>({slug:b.slug,title:b.title,status:b.status,metadata:b.metadata}));
 const [content,messages,subscribers]=await Promise.all([contentRows(false),sql`SELECT id,name,email,topic,part,message,received_at FROM figen_contact_v1 ORDER BY received_at DESC LIMIT 200`.catch(()=>[]),sql`SELECT email,consented_at FROM figen_newsletter_v1 ORDER BY consented_at DESC LIMIT 500`.catch(()=>[])]);
 return reply({ok:true,books,content,messages,subscribers});
 }catch{return reply({ok:false,error:"Veri okunamadı."},503)}
}
export async function POST(req:Request){
 if(!authorized(req))return reply({ok:false},401);
 if(req.headers.get("origin")!==new URL(req.url).origin)return reply({ok:false},403);
 if(!process.env.DATABASE_URL)return reply({ok:false},503);
 let v;try{const raw=await req.text();if(raw.length>30000)return reply({ok:false},400);v=JSON.parse(raw)}catch{return reply({ok:false},400)}
 const sql=neon(process.env.DATABASE_URL);
 try{
 if(v.action==="book"){
  const repo=getPanelRepository();const book=(await repo.listBooks()).find(b=>b.slug===v.slug&&b.authorSlug==="figen-yavuz");if(!book)return reply({ok:false},404);
  const keys=["description","descriptionEn","year","genre","publisher","isbn","pages","estimatedReadTime","printUrl"];const metadata={...book.metadata};
  for(const key of keys){if(typeof v.metadata?.[key]==="string")metadata[key]=key==="printUrl"?safeLink(v.metadata[key])||"":v.metadata[key].trim().slice(0,5000)}
  await repo.saveBook({...book,metadata},book.slug);return reply({ok:true});
 }
 if(v.action==="removeSubscriber"){const email=typeof v.email==="string"?v.email:"";if(!email)return reply({ok:false},400);await sql`DELETE FROM figen_newsletter_v1 WHERE email=${email}`;return reply({ok:true});}
 if(v.action==="content"){
  const x=v.content;if(!x||!kinds.includes(x.kind)||typeof x.slug!=="string"||!/^[a-z0-9-]{1,100}$/.test(x.slug)||typeof x.title!=="string"||!x.title.trim())return reply({ok:false},400);
  if(x.kind==="article"&&["arayisin-yolculugu","pinhan","yazmak-ve-yayimlamak","sanat-ve-icsel-yolculuk"].includes(x.slug)||x.kind==="collection"&&x.slug==="pinhan")return reply({ok:false,error:"Mevcut sabit içerik için farklı bir adres kullanın."},400);
  const field=(k:string,n:number)=>typeof x[k]==="string"?x[k].trim().slice(0,n):"";
  const content:Content={kind:x.kind,slug:x.slug,title:field("title",150),summary:field("summary",700),body:field("body",10000),image:safeLink(x.image)||"",link:safeLink(x.link)||"",date:field("date",50),category:field("category",100),published:x.published===true};
  await sql`CREATE TABLE IF NOT EXISTS figen_content_v1 (kind text NOT NULL, slug text NOT NULL, published boolean NOT NULL DEFAULT false, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(kind,slug))`;
  await sql`INSERT INTO figen_content_v1(kind,slug,published,data) VALUES (${content.kind},${content.slug},${content.published},${JSON.stringify(content)}::jsonb) ON CONFLICT(kind,slug) DO UPDATE SET published=EXCLUDED.published,data=EXCLUDED.data,updated_at=now()`;
  return reply({ok:true})
 }
 return reply({ok:false},400);
 }catch{return reply({ok:false,error:"İşlem kaydedilemedi."},503)}
}
