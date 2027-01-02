import s from "./symbolCoverTitle.module.css";
export default function SymbolCoverTitle({id,primary=false,en=false}:{id:string;primary?:boolean;en?:boolean}){
 const Heading=primary?"h1":"h2";
 return <div className={s.title}>
   <span className={s.rule} aria-hidden="true"/>
   <Heading className={s.wordmark} id={id}>SYMBOL</Heading>
   <p data-fy-align="display" className={s.brand}>BY FI COLLECTION</p>
   <p data-fy-align="display" className={s.tagline}>{en?"The Visual Language of the Unseen":"Görünmeyenin Görsel Dili"}</p>
 </div>
}

