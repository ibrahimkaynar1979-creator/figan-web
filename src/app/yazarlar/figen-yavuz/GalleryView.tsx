"use client";
import {useState} from "react";
import s from "./library.module.css";
export type GalleryItem={title:string;image:string;category:string;cover?:boolean;description?:string;date?:string};
export default function GalleryView({items}:{items:GalleryItem[]}){
 const [filter,setFilter]=useState("Tümü");
 const categories=["Tümü",...Array.from(new Set(items.map(i=>i.category)))];
 const visible=items.filter(i=>filter==="Tümü"||i.category===filter);
 return <>
  {categories.length>2&&<div className={s.filter} aria-label="Galeri kategorileri">{categories.map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>}
  <div className={s.galleryGrid}>{visible.map((i,n)=><article className={s.galleryButton+" "+s.card} data-cover={i.cover?"true":"false"} key={i.image+n}><img src={i.image} alt={i.title} loading="lazy"/><div className={s.cardCopy}><strong>{i.title}</strong><small>{[i.category,i.date].filter(Boolean).join(" · ")}</small>{i.description&&<p>{i.description}</p>}</div></article>)}</div>
 </>
}
