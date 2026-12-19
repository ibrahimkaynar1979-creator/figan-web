"use client";
import { useCallback,useEffect,useState,type FormEvent } from "react";
import PanelSidebar from "../_components/PanelSidebar";
import styles from "./Applications.module.css";

const endpoint="/api/yayin-basvuru/yonetim";
const states=["Yeni","İncelemede","Teklif hazırlanıyor","Teklif gönderildi","Tamamlandı","Olumsuz"];
const payments=["Belirlenmedi","Bekleniyor","Kısmi ödeme","Ödendi"];
type Item={id:string;createdAt:string;state:string;name:string;title:string;email:string;phone:string;type:string;genre:string;status:string;services:string[];notes:string;fileName:string;fileSize:number;offer?:string;payment?:string;note?:string};
export default function ApplicationPanel(){
 const [items,setItems]=useState<Item[]>([]),[logged,setLogged]=useState(false),[loading,setLoading]=useState(true),[error,setError]=useState(""),[pin,setPin]=useState(""),[page,setPage]=useState(0),[more,setMore]=useState(false),[busy,setBusy]=useState(false),[filter,setFilter]=useState("");
 const refresh=useCallback(async()=>{
  setLoading(true);setError("");
  try{const r=await fetch(endpoint+"?page="+page,{cache:"no-store"});if(r.status===401){setLogged(false);setItems([]);return;}const data=await r.json();if(!r.ok)throw Error(data.error||"Kayıtlar alınamadı.");setLogged(true);setItems(data.items);setMore(data.more);}catch(e){setError(e instanceof Error?e.message:"Bağlantı hatası.");}finally{setLoading(false);}
 },[page]);
 useEffect(()=>{void refresh();},[refresh]);
 async function login(e:FormEvent){e.preventDefault();setBusy(true);setError("");try{const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pin})});const data=await r.json();if(!r.ok)throw Error(data.error||"Giriş yapılamadı.");setPin("");setLogged(true);await refresh();}catch(e){setError(e instanceof Error?e.message:"Giriş yapılamadı.");}finally{setBusy(false);}}
 async function logout(){await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout"})});setLogged(false);setItems([]);setPage(0);}
 const shown=items.filter(i=>!filter||[i.name,i.title,i.state,i.id].join(" ").toLocaleLowerCase("tr").includes(filter.toLocaleLowerCase("tr")));
 return <div className={styles.shell}><PanelSidebar active="applications"/><main className={styles.main}>
 <header className={styles.header}><div><a href="/panel/reader">Yayın Merkezi</a><h1>Yayın başvuruları</h1><p>Başvuru, eser dosyası, değerlendirme ve teklif takibi.</p></div>{logged&&<button onClick={logout} className={styles.secondary}>Çıkış</button>}</header>
 {error&&<p role="alert" className={styles.error}>{error}</p>}
 {loading&&<p role="status">Yükleniyor…</p>}
 {!loading&&!logged&&<form className={styles.login} onSubmit={login}><h2>Yetkili yönetici girişi</h2><p>Mevcut sesli kitap yönetim PIN kodunuzu kullanın. Eser dosyaları yalnızca yetkili yöneticilere açıktır.</p><label>Yönetici PIN kodu<input type="password" autoComplete="current-password" value={pin} onChange={e=>setPin(e.target.value)} required maxLength={128}/></label><button disabled={busy}>{busy?"Giriş yapılıyor…":"Giriş yap"}</button></form>}
 {logged&&<><div className={styles.toolbar}><label>Başvurularda ara<input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Yazar, eser veya durum"/></label><button className={styles.secondary} onClick={refresh}>Yenile</button></div>
 {!loading&&!shown.length&&<p className={styles.empty}>Bu sayfada başvuru bulunmuyor.</p>}
 <div className={styles.list}>{shown.map(item=><Application key={item.id+item.state+(item.offer||"")+(item.note||"")} item={item} refresh={refresh}/>)}</div>
 <div className={styles.pager}><button disabled={!page} onClick={()=>setPage(p=>p-1)}>Önceki</button><span>Sayfa {page+1}</span><button disabled={!more} onClick={()=>setPage(p=>p+1)}>Sonraki</button></div></>}
 </main></div>
}
function Application({item,refresh}:{item:Item;refresh:()=>Promise<void>}){
 const [state,setState]=useState(item.state),[offer,setOffer]=useState(item.offer||""),[payment,setPayment]=useState(item.payment||payments[0]),[note,setNote]=useState(item.note||""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
 async function save(){setBusy(true);setMessage("");try{const r=await fetch(endpoint,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:item.id,state,offer,payment,note})});const data=await r.json();if(!r.ok)throw Error(data.error||"Kaydedilemedi.");setMessage("Kaydedildi.");await refresh();}catch(e){setMessage(e instanceof Error?e.message:"Kaydedilemedi.");}finally{setBusy(false);}}
 return <article className={styles.card}><div className={styles.top}><div><small>{item.type} · {new Date(item.createdAt).toLocaleDateString("tr-TR",{timeZone:"Europe/Istanbul"})}</small><h2>{item.title}</h2><p>{item.name} · {item.genre}</p></div><span className={styles.status}>{item.state}</span></div>
 <dl><div><dt>Başvuru no</dt><dd>{item.id}</dd></div><div><dt>İletişim</dt><dd>{item.email||"—"} · {item.phone||"—"}</dd></div><div><dt>Eser durumu</dt><dd>{item.status}</dd></div><div><dt>Hizmetler</dt><dd>{item.services.join(", ")||"Birlikte belirlenecek"}</dd></div><div><dt>Yazarın notu</dt><dd>{item.notes||"—"}</dd></div><div><dt>Dosya</dt><dd>{item.fileName?<a className={styles.download} href={endpoint+"?download="+item.id}>{item.fileName} · {Math.ceil(item.fileSize/1024)} KB — indir</a>:"Eklenmedi"}</dd></div></dl>
 <div className={styles.edit}><label>Değerlendirme<select value={state} onChange={e=>setState(e.target.value)}>{states.map(s=><option key={s}>{s}</option>)}</select></label><label>Teklif bedeli / açıklama<input value={offer} onChange={e=>setOffer(e.target.value)} maxLength={100} placeholder="Örn. 12.000 TL"/></label><label>Ödeme takibi (manuel)<select value={payment} onChange={e=>setPayment(e.target.value)}>{payments.map(s=><option key={s}>{s}</option>)}</select></label><label className={styles.note}>Yönetim notu<textarea value={note} onChange={e=>setNote(e.target.value)} rows={3} maxLength={3000}/></label></div>
 <div className={styles.actions}><button onClick={save} disabled={busy}>{busy?"Kaydediliyor…":"Değişiklikleri kaydet"}</button>{item.email&&<a href={"mailto:"+encodeURIComponent(item.email)+"?subject="+encodeURIComponent("22 Yayınevi · "+item.title)}>E-posta oluştur</a>}{item.phone&&<a href={"tel:"+item.phone}>Telefon et</a>}<span role="status">{message}</span></div>
 </article>
}
