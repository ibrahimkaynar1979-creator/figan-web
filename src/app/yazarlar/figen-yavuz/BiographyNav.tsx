"use client";
import {useEffect,useState} from "react";
import {createPortal} from "react-dom";
import styles from "./fixedNav.module.css";
const entries=[
 {id:"biyografi",label:"Biyografi",icon:"user"},
 {id:"zaman-cizelgesi",label:"Yolculuk",icon:"journey"},
 {id:"sanat",label:"Sanat",icon:"art"},
 {id:"by-fi-collection",label:"By Fi",icon:"collection"},
 {id:"kitap-gecmisi",label:"Kitaplar",icon:"book"},
 {id:"egitim",label:"Eğitim",icon:"education"},
 {id:"yayincilik",label:"Yayınevi",icon:"publish"},
] as const;
function Icon({name}:{name:string}){
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">{name==="user"?<><circle cx="12" cy="7.5" r="4"/><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"/></>:name==="journey"?<><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></>:name==="book"?<path d="M12 7c-2.7-2-6-2.6-9-1.5v14c3-1 6.3-.4 9 1.5 2.7-1.9 6-2.5 9-1.5v-14c-3-1.1-6.3-.5-9 1.5v14"/>:name==="art"?<><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3 1.4 1.4 0 0 1 1.1-2.3H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="12" cy="7" r=".8"/><circle cx="16.5" cy="10" r=".8"/></>:name==="collection"?<><path d="m12 3 9 9-9 9-9-9 9-9Z"/><path d="m12 8 4 4-4 4-4-4 4-4Z"/></>:name==="education"?<><path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6"/></>:<><path d="M4 5h13a3 3 0 0 1 3 3v12H6a2 2 0 0 1-2-2V5Zm0 12h16M8 9h8m-8 4h6"/></>}</svg>;
}
const root="/yazarlar/figen-yavuz";
const englishLabels=["Biography","Journey","Art","By Fi","Books","Education","Publisher"];
const homeAnchors:Record<string,string>={"biyografi":"hakkinda-tanitim","sanat":"galeri","by-fi-collection":"by-fi-collection","kitap-gecmisi":"kitaplar"};
const routes:Record<string,string>={"sanat":root+"/galeri","by-fi-collection":root+"/by-fi-collection/symbol","kitap-gecmisi":root+"/kitaplar"};
export default function BiographyNav({mode="biography",section="",english=false}:{mode?:"biography"|"home"|"interior";section?:string;english?:boolean}){
 const initial=mode==="interior"?(/Kitap|Books|book/i.test(section)?"kitap-gecmisi":/Galeri|Gallery|Sanat|Art/i.test(section)?"sanat":/By Fi|SYMBOL|PİNHAN/i.test(section)?"by-fi-collection":""):mode==="biography"?"biyografi":"";
 const [active,setActive]=useState(initial);
 const [mounted,setMounted]=useState(false);
 useEffect(()=>{setMounted(true)},[]);
 useEffect(()=>{
  if(mode==="interior"){setActive(initial);return}
  let frame=0;
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const top=Math.min(240,Math.max(120,window.innerHeight*.26));
   const present=entries.map(e=>({id:e.id,el:document.getElementById(mode==="home"?homeAnchors[e.id]||"__none":e.id)})).filter(e=>e.el);
   const current=present.filter(e=>e.el!.getBoundingClientRect().top<=top).sort((a,b)=>b.el!.getBoundingClientRect().top-a.el!.getBoundingClientRect().top)[0];
   setActive(current?.id||initial);
  })};
  update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);window.addEventListener("hashchange",update);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);window.removeEventListener("hashchange",update)};
 },[mode,initial]);
 if(!mounted)return null;
 return createPortal(<div className={styles.dock}><nav className={styles.fixedNav} lang={english?"en":"tr"} aria-label={english?"Section navigation":"Bölüm gezintisi"}>{entries.map((item,i)=>{
  const href=mode==="biography"?"#"+item.id:mode==="home"&&homeAnchors[item.id]?"#"+homeAnchors[item.id]:routes[item.id]||root+"/hakkinda#"+item.id;
  return <a href={href} key={item.id} aria-current={active===item.id?"location":undefined}><Icon name={item.icon}/><span>{english?englishLabels[i]:item.label}</span></a>
 })}</nav></div>,document.body);
}
