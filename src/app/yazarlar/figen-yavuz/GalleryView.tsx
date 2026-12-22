"use client";
import {useRef,useState} from "react";
import s from "./library.module.css";
export type GalleryItem={title:string;image:string;category:string};
export default function GalleryView({items}:{items:GalleryItem[]}){
 const [filter,setFilter]=useState("Tümü");const [chosen,setChosen]=useState<GalleryItem|null>(null);const ref=useRef<HTMLDialogElement>(null);
 const categories=["Tümü",...Array.from(new Set(items.map(i=>i.category)))];
 const visible=items.filter(i=>filter==="Tümü"||i.category===filter);
 return <><div className={s.filter}>{categories.map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className={s.grid}>{visible.map((i,index)=><button type="button" className={s.card+" "+s.galleryButton} key={i.title+index} onClick={()=>{setChosen(i);ref.current?.showModal()}}><img src={i.image} alt={i.title} loading="lazy"/><span className={s.cardCopy}><strong>{i.title}</strong><small>{i.category} · Görseli büyüt</small></span></button>)}</div>
 <dialog ref={ref} className={s.lightbox} onClose={()=>setChosen(null)} onClick={e=>{if(e.target===ref.current)ref.current?.close()}}><div className={s.actions}><strong>{chosen?.title}</strong><button type="button" onClick={()=>ref.current?.close()} aria-label="Kapat">×</button></div>{chosen&&<img src={chosen.image} alt={chosen.title}/>}</dialog></>
}
