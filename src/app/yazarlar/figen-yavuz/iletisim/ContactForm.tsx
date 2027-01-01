"use client";
import {useState,type FormEvent} from "react";
import styles from "../editorial.module.css";
export default function ContactForm({english,initialTopic,part}:{english:boolean;initialTopic:string;part:string}){
  const t=(tr:string,en:string)=>english?en:tr;
  const topics=[["genel",t("Okur mesajı","Reader message")],["pinhan","By Fi Collection · PİNHAN"],["symbol","By Fi Collection · SYMBOL"],["basili",t("Basılı kitap","Printed book")],["basin",t("Röportaj ve basın","Interview and press")],["etkinlik",t("Etkinlik ve imza günü","Events and signings")],["yayincilik",t("Yayıncılık","Publishing")],["abonelik",t("Bülten aboneliği","Newsletter subscription")]];
  const [topic,setTopic]=useState(topics.some(i=>i[0]===initialTopic)?initialTopic:"genel");
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  async function compose(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const form=e.currentTarget;const data=new FormData(form);setBusy(true);setStatus("");
    try{
      const res=await fetch("/api/yazarlar/figen-yavuz/iletisim",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:data.get("name"),email:data.get("email"),message:data.get("message"),topic,part,consent:data.get("consent")==="on",website:data.get("website")})});
      if(!res.ok)throw Error();
      setStatus(t("Mesajınız iletişim kutusuna kaydedildi. E-posta gönderimi yapılmadı.","Your message was saved to the contact inbox. No email was sent."));form.reset();
    }catch{setStatus(t("Mesaj kaydedilemedi. Lütfen daha sonra tekrar deneyin veya info@22yayinevi.com adresine yazın.","Your message could not be saved. Please retry or email info@22yayinevi.com."))}
    finally{setBusy(false)}
  }
  return <form className={styles.contactForm} onSubmit={compose}>
    <h2>{t("Mesajınızı gönderin","Send your message")}</h2>
    <label>{t("Konu","Subject")}<select value={topic} onChange={e=>setTopic(e.target.value)}>{topics.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
    {part&&<p className={styles.status}>{part}</p>}
    <label>{t("Adınız","Your name")}<input name="name" required maxLength={100} autoComplete="name"/></label>
    <label>{t("E-posta adresiniz","Email address")}<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
    <label>{t("Mesajınız","Your message")}<textarea name="message" maxLength={1600} required defaultValue={topic==="pinhan"?(t("Merhaba, PİNHAN koleksiyonu hakkında bilgi almak istiyorum.","Hello, I would like information about PİNHAN.")+(part?" "+part:"")):topic==="symbol"?t("Merhaba, SYMBOL koleksiyonu hakkında bilgi almak istiyorum.","Hello, I would like information about SYMBOL."):""}/></label>
    <div hidden><label>Web sitesi<input name="website" tabIndex={-1}/></label></div><label><span><input type="checkbox" name="consent" required style={{width:18,minHeight:18,marginRight:8}}/>{t("Mesajıma yanıt verilmesi için bilgilerimin işlenmesini onaylıyorum.","I consent to the processing of my information to respond to my message.")}</span></label><small>{t("Mesajınız yönetim iletişim kutusuna kaydedilir.","Your message is saved to the contact inbox.")} <a href="/gizlilik">{t("Gizlilik","Privacy")}</a></small>
    <button className={styles.pill} type="submit" disabled={busy}>{busy?t("Kaydediliyor…","Saving…"):t("Mesajı gönder","Send message")} →</button>
    {status&&<p role="status" className={styles.status}>{status}</p>}
  </form>
}
