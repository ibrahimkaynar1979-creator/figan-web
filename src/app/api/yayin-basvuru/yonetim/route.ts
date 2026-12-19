import { allow, authorized, configured, decrypt, init, issueSession, NO_CACHE, PAYMENTS, pinValid, reply, sameOrigin, seal, sessionCookie, STATES, unseal, validId } from "@/lib/publishingApplications";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function POST(req:Request){
 if(!configured())return reply({error:"Yönetim sistemi yapılandırılmamış."},503);
 if(!sameOrigin(req))return reply({error:"Geçersiz kaynak."},403);
 try{
  const body=await req.json();
  if(body.action==="logout")return reply({success:true},200,{"Set-Cookie":sessionCookie("",0)});
  await init();
  if(!await allow(req,"login",8,15))return reply({error:"Çok fazla giriş denemesi. 15 dakika sonra deneyin."},429);
  if(typeof body.pin!=="string"||body.pin.length>128||!pinValid(body.pin))return reply({error:"Yönetici PIN kodu geçersiz."},401);
  return reply({success:true},200,{"Set-Cookie":sessionCookie(issueSession(),28800)});
 }catch{return reply({error:"Giriş yapılamadı."},500);}
}
export async function GET(req:Request){
 if(!authorized(req))return reply({error:"Yönetici girişi gerekli."},401);
 try{
  const db=await init(),url=new URL(req.url),download=url.searchParams.get("download");
  if(download){
   if(!validId(download))return reply({error:"Geçersiz kayıt."},400);
   const [row]=await db`SELECT payload,manuscript FROM publishing_applications_v12 WHERE id=${download}::uuid`;
   if(!row?.manuscript)return reply({error:"Dosya bulunamadı."},404);
   const data=decrypt(String(row.manuscript));const name=String(unseal(String(row.payload)).fileName||"eser-dosyasi");
   return new Response(new Uint8Array(data),{headers:{...NO_CACHE,"Content-Type":"application/octet-stream","Content-Disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(name).replace(/['()]/g,"_")}});
  }
  const page=Math.min(10000,Math.max(0,parseInt(url.searchParams.get("page")||"0",10)||0));
  const rows=await db`SELECT id,created_at,payload,state,details FROM publishing_applications_v12 ORDER BY created_at DESC LIMIT 51 OFFSET ${page*50}`;
  return reply({items:rows.slice(0,50).map(row=>({id:row.id,createdAt:row.created_at,state:row.state,...unseal(String(row.payload)),...(row.details?unseal(String(row.details)):{})})),more:rows.length>50});
 }catch{return reply({error:"Kayıtlar alınamadı."},500);}
}
export async function PATCH(req:Request){
 if(!authorized(req))return reply({error:"Yönetici girişi gerekli."},401);
 if(!sameOrigin(req))return reply({error:"Geçersiz kaynak."},403);
 try{
  const {id,state,offer,payment,note}=await req.json();
  if(!validId(id)||!STATES.includes(state)||!PAYMENTS.includes(payment)||typeof offer!=="string"||offer.length>100||typeof note!=="string"||note.length>3000)return reply({error:"Geçersiz kayıt bilgileri."},400);
  const db=await init(),rows=await db`UPDATE publishing_applications_v12 SET state=${state},details=${seal({offer,payment,note})},updated_at=now() WHERE id=${id}::uuid RETURNING id`;
  return rows.length?reply({success:true}):reply({error:"Kayıt bulunamadı."},404);
 }catch{return reply({error:"Kayıt güncellenemedi."},500);}
}
