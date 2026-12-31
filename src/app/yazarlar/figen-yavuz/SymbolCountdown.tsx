"use client";
import {useEffect,useState} from "react";
import s from "./symbolCountdown.module.css";
const launch=Date.parse("2027-02-19T00:00:00+03:00");
export default function SymbolCountdown({en=false}:{en?:boolean}){
 const [seconds,setSeconds]=useState<number|null>(null);
 useEffect(()=>{const tick=()=>setSeconds(Math.max(0,Math.floor((launch-Date.now())/1000)));tick();const timer=window.setInterval(tick,1000);return()=>window.clearInterval(timer)},[]);
 const labels=en?["Days","Hours","Minutes","Seconds"]:["Gün","Saat","Dakika","Saniye"];
 const values=seconds===null?["—","—","—","—"]:[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,"0"));
 return <div className={s.band}>
  <div className={s.heading}><span>{seconds===0?(en?"Collection published":"Koleksiyon yayınlandı"):(en?"Time until collection launch":"Koleksiyon yayın tarihine kalan süre")}</span><time dateTime="2027-02-19">19.02.2027</time></div>
  <div className={s.units} role="timer" aria-label={en?"Time until launch":"Yayına kalan süre"}>{values.map((value,i)=><div key={labels[i]}><strong>{value}</strong><small>{labels[i]}</small></div>)}</div>
 </div>
}
