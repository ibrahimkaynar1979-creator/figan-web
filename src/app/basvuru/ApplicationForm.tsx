"use client";
import { useState, useRef, type FormEvent } from "react";
const services = ["Editörlük & redaksiyon","Mizanpaj & kapak","Basılı kitap & dağıtım","E-kitap / 22 Reader","Sesli kitap / 22 Audio","Yazar sitesi","Dijital dağıtım","Çeviri"];
export default function ApplicationForm({founder}:{founder:boolean}) {
  const [summary,setSummary] = useState("");
  const [selected,setSelected]=useState<string[]>([]);
  const [type,setType]=useState(founder?"İlk 22 Kurucu Yazar":"Genel yayın başvurusu");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false),[reference,setReference]=useState("");
  const formRef=useRef<HTMLFormElement>(null);
  function prepare(event: FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    const get=(key:string)=>String(form.get(key)??"").trim();
    if(!get("name") || !get("title")){setError("Lütfen adınızı ve eser adını girin.");return;}
    if(!get("email") && !get("phone")){setError("En az bir iletişim bilgisi girin.");return;}
    const file=form.get("manuscript");
    if(file instanceof File&&file.size>2*1024*1024){setError("Dosya 2 MB sınırını aşıyor. Daha büyük dosyaları e-posta ile paylaşabilirsiniz.");return;}
    setError("");setReference("");
    setSummary(["22 YAYINEVİ — YAYIN BAŞVURUSU","Başvuru türü: "+type,"Ad soyad: "+get("name"),"E-posta: "+(get("email")||"—"),"Telefon: "+(get("phone")||"—"),"Eser adı: "+get("title"),"Tür: "+get("genre"),"Dosya durumu: "+get("status"),"Hizmetler: "+(selected.join(", ")||"Birlikte belirlenecek"),"Dosya: "+(file instanceof File&&file.size?file.name:"Eklenmedi"),"Not: "+(get("notes")||"—")].join("\n"));
  }
  async function send(){
    if(!formRef.current||busy||!summary||reference)return;
    const form=new FormData(formRef.current);form.set("type",type);form.set("services",JSON.stringify(selected));setBusy(true);setError("");
    try{const response=await fetch("/api/yayin-basvuru",{method:"POST",body:form});const result=await response.json();if(!response.ok)throw Error(result.error||"Başvuru gönderilemedi.");setReference(result.reference);setSummary("");}catch(e){setError(e instanceof Error?e.message:"Başvuru gönderilemedi.");}finally{setBusy(false);}
  }
  function download(){const url=URL.createObjectURL(new Blob([summary],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="22-yayinevi-basvuru.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <div className="v11-application-grid">
    <form ref={formRef} className="v11-application-form" onSubmit={prepare} onChange={()=>{if(summary)setSummary("");if(reference)setReference("");}}>
      <h2>Başvuru bilgileri</h2>
      <label>Başvuru türü<select value={type} onChange={event=>setType(event.target.value)}><option>Genel yayın başvurusu</option><option>İlk 22 Kurucu Yazar</option></select></label>
      <div className="v11-form-grid"><label>Ad soyad *<input name="name" autoComplete="name" required maxLength={120}/></label><label>Eser adı *<input name="title" required maxLength={160}/></label><label>E-posta<input name="email" type="email" autoComplete="email" maxLength={150}/></label><label>Telefon<input name="phone" type="tel" autoComplete="tel" maxLength={30}/></label><label>Eser türü<select name="genre"><option>Roman / hikâye</option><option>Şiir</option><option>Deneme / inceleme</option><option>İçsel yolculuk / kişisel gelişim</option><option>Eğitim</option><option>Çocuk kitabı</option><option>Diğer</option></select></label><label>Dosya durumu<select name="status"><option>Hazır dosya</option><option>Yazım aşamasında</option><option>Yayımlanmış eser</option><option>Proje / fikir aşamasında</option></select></label></div>
      <fieldset><legend>İlgilendiğiniz hizmetler</legend><div className="v11-checks">{services.map(service=><label key={service}><input type="checkbox" checked={selected.includes(service)} onChange={event=>setSelected(previous=>event.target.checked?[...previous,service]:previous.filter(item=>item!==service))}/>{service}</label>)}</div></fieldset>
      <label>Eseriniz ve yayın hedefiniz hakkında kısa bilgi<textarea name="notes" rows={5} maxLength={1800} placeholder="Tahmini sayfa sayısı, hedef okur, istediğiniz yayın biçimi…"/></label>
      <label>Eser dosyası (isteğe bağlı)<input className="v12-file-input" name="manuscript" type="file" accept=".pdf,.docx,.txt"/><small className="v12-file-help">PDF, DOCX veya TXT · en fazla 2 MB. Daha büyük dosyalar için e-posta ile iletişime geçebilirsiniz.</small></label>
      <label className="v11-consent"><input type="checkbox" name="consent" value="yes" required/><span><a href="/gizlilik" target="_blank" rel="noreferrer">Gizlilik Politikasını</a> okudum. Gönderdiğim başvuru bilgilerinin ve dosyamın yayın değerlendirmesi amacıyla işleneceğini anlıyorum.</span></label>
      {error&&<p role="alert" className="v11-error">{error}</p>}
      {reference&&<div className="v12-success" role="status"><strong>Başvurunuz kaydedildi.</strong><p>Yayınevimiz başvurunuzu değerlendirecek. Başvuru numaranız: {reference}</p></div>}
      <button className="v11-button" type="submit" disabled={busy}>Başvuru metnimi hazırla →</button>
      {summary && <section className="v11-review" aria-live="polite"><h2>Göndermeden önce kontrol edin</h2><pre>{summary}</pre><p>Henüz hiçbir bilgi gönderilmedi. Bilgileriniz doğruysa doğrudan yayınevine iletin veya alternatif iletişim kanallarını kullanın.</p><div className="v11-cta-row"><button className="v11-button" type="button" onClick={send} disabled={busy}>{busy?"Gönderiliyor…":"Başvuruyu yayınevine ilet →"}</button><a className="v11-button v11-secondary" href={"https://wa.me/905532419397?text="+encodeURIComponent(summary)} target="_blank" rel="noreferrer">WhatsApp’ta aç →</a><a className="v11-button v11-secondary" href={"mailto:info@22yayinevi.com?subject="+encodeURIComponent("22 Yayınevi yayın başvurusu")+"&body="+encodeURIComponent(summary)}>E-posta oluştur</a><button type="button" className="v11-button v11-secondary" onClick={download}>Metni indir</button></div></section>}
    </form>
    <aside className="v11-application-aside"><h2>Nasıl ilerliyoruz?</h2><ol><li><strong>Başvurunuzu hazırlayın.</strong><p>Hizmetleri seçin ve eserinizin durumunu belirtin.</p></li><li><strong>Dosyanızı paylaşın.</strong><p>Eser dosyanızı güvenli başvuru formuna ekleyin veya uygun iletişim kanalını tercih edin.</p></li><li><strong>Değerlendirme ve teklif.</strong><p>Eserin kapsamı ve ihtiyaçlarınıza göre yayın planı ve teklif görüşülür.</p></li></ol><p>Bilgileriniz ve dosyanız yalnızca başvuruyu gönderdiğinizde kaydedilir. Başvuru, yayın kabulü veya sözleşme anlamına gelmez.</p><a href="/kurucu-yazar">İlk 22 Kurucu Yazar Statüsü →</a><a href="tel:+905532419397">0 553 241 93 97</a></aside>
  </div>;
}
