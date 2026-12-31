import s from "./symbolCoverTitle.module.css";
export default function SymbolCoverTitle({id,primary=false,en=false}:{id:string;primary?:boolean;en?:boolean}){
 const Heading=primary?"h1":"h2";
 return <div className={s.title}>
   <div className={s.crop}><img src="/figen-yavuz/symbol-volume-1-cover.webp" alt="" width={1086} height={1448} loading="eager"/></div>
   <div className={s.semantic}><Heading id={id}>SYMBOL</Heading><p>BY FI COLLECTION</p><p>{en?"The Visual Language of the Unseen":"Görünmeyenin Görsel Dili"}</p></div>
 </div>
}
