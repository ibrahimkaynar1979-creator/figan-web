"use client";
import {useState,type FormEvent} from "react";
import e from "./editorial.module.css";
export default function NewsletterForm({english=false,compact=false}:{english?:boolean;compact?:boolean}){
 const t=(tr:string,en:string)=>english?en:tr;
 const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);const [success,setSuccess]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();if(busy)return;
  const form=event.currentTarget;const data=new FormData(form);setBusy(true);setStatus("");
  try{const r=await fetch("/api/yazarlar/figen-yavuz/bulten",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:data.get("email"),consent:data.get("consent")==="on",website:data.get("website")})});const result=await r.json().catch(()=>null);
  if(r.ok&&result?.success){setSuccess(true);setStatus(t("Abonelik tercihiniz kaydedildi. Teşekkür ederiz.","Your subscription request was recorded. Thank you."));form.reset()}
  else setStatus(r.status===429?t("Çok fazla istek. Bir süre sonra tekrar deneyin.","Too many requests. Please try again later."):r.status===400?t("E-posta adresinizi ve onayınızı kontrol edin.","Check your email address and consent."):t("Şu anda kayıt alınamadı. Daha sonra tekrar deneyebilir veya e-posta ile ulaşabilirsiniz.","We cannot record your request right now. Please try again later or contact us by email."));
  }catch{setStatus(t("Bağlantı kurulamadı. Lütfen tekrar deneyin.","Could not connect. Please try again."))}finally{setBusy(false)}
 }
 return <form className={e.contactForm+(compact?" "+e.compactNewsletter:"")} onSubmit={submit}>
  {!compact&&<h2>{t("Figen Yavuz'dan Mektuplar","Letters from Figen Yavuz")}</h2>}
  {!success&&<><label>{t("E-posta adresiniz","Your email address")}<input type="email" name="email" required maxLength={254} autoComplete="email" placeholder={t("ornek@eposta.com","name@example.com")}/></label>
  <div hidden aria-hidden="true"><label>Web sitesi<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  <label className={e.newsConsent}><input type="checkbox" name="consent" required/><span>{t("Yeni yazı, eser ve duyuruları e-postayla almak istiyorum.","I agree to receive new writing and announcements by email.")}</span></label>
  <button className={e.newsSubmit} disabled={busy} type="submit">{busy?t("Kaydediliyor…","Submitting…"):t("Bültene katıl →","Subscribe →")}</button></>}
  {status&&<p role={success?"status":"alert"}>{status} {!success&&<a href="mailto:info@22yayinevi.com">{t("E-posta gönder","Email us")}</a>}</p>}
  <small>{t("Abonelikten dilediğiniz zaman çıkabilirsiniz.","You can unsubscribe at any time.")} <a href="mailto:info@22yayinevi.com">info@22yayinevi.com</a> · <a href="/gizlilik">{t("Gizlilik","Privacy")}</a></small>
 </form>
}
