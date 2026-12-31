"use client";
import {useState} from "react";
import s from "./editorial.module.css";
export default function ArticleTools({title,previous,next}:{title:string;previous?:{title:string;href:string};next?:{title:string;href:string}}){
 const [status,setStatus]=useState("");
 async function share(){try{if(navigator.share){await navigator.share({title,url:location.href});return}await navigator.clipboard.writeText(location.href);setStatus("Bağlantı kopyalandı.")}catch(error){if(error instanceof Error&&error.name==="AbortError")return;setStatus("Bağlantıyı adres çubuğundan kopyalayabilirsiniz.")}}
 return <div className={s.articleTools}><button type="button" className={s.secondary} onClick={share}>Yazıyı paylaş</button><span role="status">{status}</span>{(previous||next)&&<nav aria-label="Önceki ve sonraki yazılar">{previous&&<a href={previous.href}><small>← Önceki yazı</small><strong>{previous.title}</strong></a>}{next&&<a href={next.href}><small>Sonraki yazı →</small><strong>{next.title}</strong></a>}</nav>}</div>
}
