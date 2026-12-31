import s from "./agencyCredit.module.css";
export default function AgencyCredit({english=false}:{english?:boolean}){
 return <div className={s.credit}><small>{english?"Software & Design":"Yazılım & Tasarım"}</small><img src="/figen-yavuz/naribo-creative-agency.webp" alt="Naribo Creative Agency" width={303} height={55} loading="lazy"/></div>
}
