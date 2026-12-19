import { randomUUID } from "node:crypto";
import { allow, configured, encrypt, init, MAX_FILE, reply, sameOrigin, seal, SERVICES, sql } from "@/lib/publishingApplications";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){if(!configured())return reply({available:false},503);try{const db=sql();await db`SELECT 1`;return reply({available:true});}catch{return reply({available:false},503);}}
export async function POST(req:Request){
 if(!configured())return reply({error:"Başvuru sistemi şu anda kullanılamıyor. WhatsApp veya e-posta ile iletişim kurabilirsiniz."},503);
 if(!sameOrigin(req))return reply({error:"Geçersiz gönderim kaynağı."},403);
 if(Number(req.headers.get("content-length")||0)>MAX_FILE+100000)return reply({error:"Dosya en fazla 2 MB olabilir."},413);
 try{
  const db=await init();
  if(!await allow(req,"submit",5,15))return reply({error:"Çok fazla deneme yaptınız. 15 dakika sonra tekrar deneyin."},429);
  const form=await req.formData();
  const read=(name:string)=>String(form.get(name)||"").trim();
  const name=read("name"),title=read("title"),email=read("email"),phone=read("phone"),notes=read("notes"),type=read("type"),genre=read("genre"),status=read("status");
  if(name.length<2||name.length>120||title.length<1||title.length>160||notes.length>1800||email.length>150||phone.length>30||(!email&&!phone)||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||(phone&&!/^[+\d().\s-]{7,30}$/.test(phone))||read("consent")!=="yes"||!["Genel yayın başvurusu","İlk 22 Kurucu Yazar"].includes(type)||genre.length>100||status.length>100)return reply({error:"Lütfen başvuru bilgilerini ve gizlilik onayını kontrol edin."},400);
  let services:unknown;try{services=JSON.parse(read("services")||"[]");}catch{return reply({error:"Geçersiz hizmet seçimi."},400);}
  if(!Array.isArray(services)||services.length>SERVICES.length||!services.every(s=>SERVICES.includes(s)))return reply({error:"Geçersiz hizmet seçimi."},400);
  const manuscript=form.get("manuscript");let fileName="",fileSize=0,ciphertext:string|null=null;
  if(manuscript instanceof File && manuscript.size){
   if(manuscript.size>MAX_FILE)return reply({error:"Dosya en fazla 2 MB olabilir."},413);
   fileName=manuscript.name.replace(/[\x00-\x1f\/\\]/g,"_").slice(0,180);const ext=fileName.toLowerCase().split(".").pop();
   const data=Buffer.from(await manuscript.arrayBuffer());
   if(!((ext==="pdf"&&data.subarray(0,5).toString()==="%PDF-")||(ext==="docx"&&data[0]===80&&data[1]===75&&data[2]===3&&data[3]===4)||(ext==="txt"&&!data.includes(0))))return reply({error:"Yalnızca PDF, DOCX veya TXT dosyaları kabul edilir."},400);
   fileSize=data.length;ciphertext=encrypt(data);
  }
  const id=randomUUID();
  const payload=seal({name,title,email,phone,notes,type,genre,status,services,fileName,fileSize,consent:true});
  await db`INSERT INTO publishing_applications_v12(id,payload,manuscript) VALUES (${id},${payload},${ciphertext})`;
  return reply({success:true,reference:id},201);
 }catch{return reply({error:"Başvuru kaydedilemedi. Yeniden deneyin veya iletişim kanallarımızı kullanın."},500);}
}
