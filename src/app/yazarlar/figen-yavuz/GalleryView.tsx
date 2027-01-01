"use client";
import {useRef,useState} from "react";
import s from "./library.module.css";
export type GalleryItem={title:string;image:string;category:string;cover?:boolean;description?:string};
export default function GalleryView({items}:{items:GalleryItem[]}){
 const [filter,setFilter]=useState("Tümü");const [index,setIndex]=useState<number|null>(null);const [zoom,setZoom]=useState(false);const ref=useRef<HTMLDialogElement>(null);const opener=useRef<HTMLElement|null>(null);const touch=useRef<number|null>(null);
 const categories=["Tümü",...Array.from(new Set(items.map(i=>i.category)))];
 const visible=items.filter(i=>filter==="Tümü"||i.category===filter);
 const chosen=index!==null?visible[index]:null;
 function move(delta:number){if(index===null||visible.length<2)return;setZoom(false);setIndex((index+delta+visible.length)%visible.length)}
 function open(i:number,event:React.MouseEvent<HTMLButtonElement>){opener.current=event.currentTarget;setIndex(i);setZoom(false);ref.current?.showModal()}
 function close(){ref.current?.close()}
 return <>
  {categories.length>2&&<div className={s.filter} aria-label="Galeri kategorileri">{categories.map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>}
  <div className={s.galleryGrid}>{visible.map((i,n)=><button type="button" className={s.galleryButton+" "+s.card} data-cover={i.cover?"true":"false"} key={i.image+n} onClick={e=>open(n,e)} aria-label={"Görseli büyüt: "+i.title}><img src={i.image} alt={i.title} loading="lazy"/><span className={s.cardCopy}><strong>{i.title}</strong><small>{i.category}</small>{i.description&&<small>{i.description}</small>}</span></button>)}</div>
  <dialog ref={ref} className={s.lightbox} aria-label="Galeri görseli" onClose={()=>{setIndex(null);setZoom(false);opener.current?.focus()}} onClick={e=>{if(e.target===ref.current)close()}} onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
   <div className={s.galleryDialogHead}><strong>{chosen?.title}</strong><button type="button" onClick={close} aria-label="Kapat">×</button></div>
   {chosen&&<figure className={s.galleryFigure} style={{overflow:zoom?"auto":undefined,maxHeight:"67dvh"}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!zoom&&start!==null&&Math.abs(e.changedTouches[0].clientX-start)>55)move(e.changedTouches[0].clientX<start?1:-1)}}><img src={chosen.image} alt={chosen.title} style={zoom?{maxWidth:"none",maxHeight:"none",width:"160%"}:undefined}/></figure>}
   {chosen?.description&&<p className={s.galleryDescription}>{chosen.description}</p>}
   <div className={s.galleryDialogNav}><button type="button" aria-label="Önceki görsel" disabled={visible.length<2} onClick={()=>move(-1)}>‹</button><span aria-live="polite">{(index??0)+1} / {visible.length}</span><button type="button" aria-label={zoom?"Normal görünüm":"Yakınlaştır"} aria-pressed={zoom} onClick={()=>setZoom(v=>!v)}>{zoom?"−":"+"}</button><button type="button" aria-label="Sonraki görsel" disabled={visible.length<2} onClick={()=>move(1)}>›</button></div>
  </dialog>
 </>
}

