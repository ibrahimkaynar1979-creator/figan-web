"use client";
import {useEffect,useState} from "react";
import styles from "./biographyPage.module.css";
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
export default function BiographyNav(){
 const [active,setActive]=useState("");
 useEffect(()=>{
 let frame=0;
 const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const top=Math.max(125,(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+22);const current=entries.filter(x=>(document.getElementById(x.id)?.getBoundingClientRect().top??Infinity)<top).pop();setActive(current?.id||"");})};
 update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
 },[]);
 return <div className={styles.navDock}><nav className={styles.sectionNav} aria-label="Hakkımda bölüm gezintisi">{entries.map(item=><a href={"#"+item.id} key={item.id} aria-current={active===item.id?"location":undefined}><Icon name={item.icon}/><span>{item.label}</span></a>)}</nav></div>;
}
