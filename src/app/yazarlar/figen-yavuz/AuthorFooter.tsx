import s from "./authorFooter.module.css";
import AgencyCredit from "./AgencyCredit";
import Icon from "./FigenIcon";
const root="/yazarlar/figen-yavuz";
export default function AuthorFooter({english=false,home=false,publisherHref="/",reader="/oku/bir-sifacinin-kanadi",audio="/dinle/bir-sifacinin-kanadi"}:{english?:boolean;home?:boolean;publisherHref?:string;reader?:string;audio?:string}){
 const t=(tr:string,en:string)=>english?en:tr;
 const start=root+(english?"/en":"");
 const personal=[["/hakkinda",t("Hakkımda","About (TR)")],["/kitaplar",t("Kitaplarım","Books (TR)")],["/siirler",t("Şiirlerim","Poetry (TR)")],["/yazilar",t("Yazarın Defteri","Journal (TR)")],["/galeri",t("Galeri","Gallery (TR)")],["/iletisim"+(english?"?lang=en":""),t("İletişim","Contact")]];
 const brands=[
  {href:root+"/by-fi-collection/symbol",title:"By Fi Collection",kind:"symbol",icon:"diamond"},
  {href:publisherHref,title:"22 Yayınevi",kind:"publisher",icon:"book"},
  {href:reader,title:"22 Reader",kind:"reader",icon:"reader"},
  {href:audio,title:"22 Audio",kind:"audio",icon:"headphones"}
 ] as const;
 return <footer className={s.footer} id="fy-footer">
   <div className={s.inner}>
     <div className={s.mast}><a className={s.identity} href={home?"#fy-top":start} aria-label="Figen Yavuz"><strong>figenyavuz.com</strong><small>{t("Yazar · Şair · Yayıncı","Author · Poet · Publisher")}</small></a><a className={s.top} href={home?"#fy-top":"#fy-editorial-top"} aria-label={t("Yukarı çık","Back to top")} title={t("Yukarı çık","Back to top")}>↑</a></div>
     <nav className={s.brands} aria-label={t("Markalar ve yayınlar","Brands and publications")}>
      {brands.map(b=><a key={b.kind} className={s.brandTile} data-brand={b.kind} href={b.href} aria-label={b.title}>
       {b.kind==="publisher"?<img src="/22_yayinevi_logo_1.png" alt="22 Yayınevi" loading="lazy"/>:<span className={s.brandName}><Icon name={b.icon} size={19}/><span>{b.title}</span></span>}
       <Icon name="arrow" size={15}/>
      </a>)}
     </nav>
     <div className={s.links}>
       <nav aria-label="Figen Yavuz"><h3>Figen Yavuz</h3><div>{personal.map(([p,l])=><a key={p} href={root+p}>{l}</a>)}</div></nav>
       <nav aria-label={t("Bilgi ve iletişim","Information and contact")}><h3>{t("Bilgi ve iletişim","Information & contact")}</h3><div><a href={root+"/etkinlikler"}>{t("Etkinlikler","Events (TR)")}</a><a href={root+"/basin"}>{t("Basın","Press (TR)")}</a><a href={root+"/bulten"}>{t("Bülten","Newsletter (TR)")}</a><a href="/gizlilik">{t("Gizlilik","Privacy (TR)")}</a><a href="mailto:info@22yayinevi.com">E-posta</a></div></nav>
     </div>
     <div className={s.bottom}><small>© {new Date().getFullYear()} Figen Yavuz</small><AgencyCredit english={english}/></div>
   </div>
 </footer>
}
