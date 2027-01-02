import s from "./symbolBookMockup.module.css";
/** A perspective hardcover display built from the untouched, supplied volume cover. */
export default function SymbolBookMockup({volume}:{volume:number}){
 return <div className={s.stage} data-volume={volume} role="img" aria-label={"SYMBOL "+volume+" — üç boyutlu cilt görünümü"}>
  <div className={s.shadow} aria-hidden="true"/>
  <div className={s.book} aria-hidden="true">
   <div className={s.back}/>
   <div className={s.top}/>
   <div className={s.spine}><span>SYMBOL <i>{volume}</i></span><small>FİGEN YAVUZ</small><b>22</b></div>
   <div className={s.front}><img src={"/figen-yavuz/symbol-volume-"+volume+".png"} alt="" width={480} height={733} loading="lazy"/></div>
  </div>
 </div>
}
