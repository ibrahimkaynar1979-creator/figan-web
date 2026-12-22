"use client";
import {useState,type FormEvent} from "react";
import e from "./editorial.module.css";
export default function NewsletterForm(){
 const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();const form=event.currentTarget;const data=new FormData(form);setBusy(true);setStatus("");try{const r=await fetch("/api/yazarlar/figen-yavuz/bulten",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:data.get("email"),consent:data.get("consent")==="on",website:data.get("website")})});if(!r.ok)throw Error();setStatus("Abonelik tercihiniz kaydedildi.");form.reset()}catch{setStatus("Şu anda kayıt alınamadı. Lütfen daha sonra tekrar deneyin.")}finally{setBusy(false)}}
 return <form className={e.contactForm} onSubmit={submit}><h2>Bültene katıl</h2><label>E-posta adresiniz<input type="email" name="email" required maxLength={254} autoComplete="email"/></label><div hidden><label>Web sitesi<input name="website" tabIndex={-1}/></label></div><label><span><input type="checkbox" name="consent" required style={{width:18,minHeight:18,marginRight:8}}/>Yeni yazı, eser ve duyuruları e-postayla almak istiyorum.</span></label><small>Abonelikten çıkmak için <a href="/yazarlar/figen-yavuz/iletisim?konu=abonelik">talep gönderebilirsiniz</a>. <a href="/gizlilik">Gizlilik</a></small><button className={e.pill} disabled={busy}>{busy?"Kaydediliyor…":"Abone ol"}</button>{status&&<p role="status">{status}</p>}</form>
}
