"use client";
import {useState,type FormEvent} from "react";
import styles from "../editorial.module.css";
export default function ContactForm({english,initialTopic,part}:{english:boolean;initialTopic:string;part:string}){
  const t=(tr:string,en:string)=>english?en:tr;
  const topics=[["genel",t("Okur mesajı","Reader message")],["pinhan","By Fi Collection · PİNHAN"],["basili",t("Basılı kitap","Printed book")],["basin",t("Röportaj ve basın","Interview and press")],["etkinlik",t("Etkinlik ve imza günü","Events and signings")],["yayincilik",t("Yayıncılık","Publishing")]];
  const [topic,setTopic]=useState(topics.some(i=>i[0]===initialTopic)?initialTopic:"genel");
  const [status,setStatus]=useState("");
  function compose(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);
    const subject="Figen Yavuz · "+(topics.find(i=>i[0]===topic)?.[1]||"İletişim")+(topic==="pinhan"&&part?" · "+part:"");
    const body=t("Adınız: ","Name: ")+String(data.get("name")||"")+"\n"+t("E-posta: ","Email: ")+String(data.get("email")||"")+"\n\n"+String(data.get("message")||"");
    window.location.href="mailto:info@22yayinevi.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
    setStatus(t("E-posta taslağı hazırlandı. Mesajınızı göndermek için e-posta uygulamanızdaki Gönder düğmesini kullanın.","Your email draft is prepared. Send it using your email application."));
  }
  return <form className={styles.contactForm} onSubmit={compose}>
    <h2>{t("Mesajınızı hazırlayın","Prepare your message")}</h2>
    <label>{t("Konu","Subject")}<select value={topic} onChange={e=>setTopic(e.target.value)}>{topics.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
    {topic==="pinhan"&&part&&<p className={styles.status}>{part}</p>}
    <label>{t("Adınız","Your name")}<input name="name" required maxLength={100} autoComplete="name"/></label>
    <label>{t("E-posta adresiniz","Email address")}<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
    <label>{t("Mesajınız","Your message")}<textarea name="message" maxLength={1600} required defaultValue={topic==="pinhan"?(t("Merhaba, PİNHAN koleksiyonu hakkında bilgi almak istiyorum.","Hello, I would like information about PİNHAN.")+(part?" "+part:"")):""}/></label>
    <small>{t("Bu form doğrudan mesaj göndermez. E-posta uygulamanızda bir taslak açar; gönderim sizin onayınızla gerçekleşir.","This form opens a draft in your email application; it does not send automatically.")} <a href="/gizlilik">{t("Gizlilik","Privacy")}</a></small>
    <button className={styles.pill} type="submit">{t("E-posta taslağını aç","Open email draft")} →</button>
    {status&&<p role="status" className={styles.status}>{status}</p>}
  </form>
}
