import s from "./authorFooter.module.css";
import AgencyCredit from "./AgencyCredit";
import Icon from "./FigenIcon";
const root="/yazarlar/figen-yavuz";
export default function AuthorFooter({english=false,home=false,publisherHref="/",reader="/oku/bir-sifacinin-kanadi",audio="/dinle/bir-sifacinin-kanadi"}:{english?:boolean;home?:boolean;publisherHref?:string;reader?:string;audio?:string}){
 const t=(tr:string,en:string)=>english?en:tr;
 const start=root+(english?"/en":"");
 const personal=[["/hakkinda",t("Hakkımda","About (TR)")],["/kitaplar",t("Kitaplarım","Books (TR)")],["/siirler",t("Şiirlerim","Poetry (TR)")],["/yazilar",t("Yazarın Defteri","Journal (TR)")],["/galeri",t("Galeri","Gallery (TR)")],["/iletisim"+(english?"?lang=en":""),t("İletişim","Contact")]];
 const info=[
  {href:root+"/etkinlikler",title:t("Etkinlikler","Events (TR)")},
  {href:root+"/basin",title:t("Basın","Press (TR)")},
  {href:root+"/bulten",title:t("Bülten","Newsletter (TR)")},
  {href:"/gizlilik",title:t("Gizlilik","Privacy (TR)")},
  {href:"mailto:info@22yayinevi.com",title:t("E-posta","E-mail")},
 ];
 const formats=[
  {href:audio,title:"22 Audio",detail:t("Sesli kitaplar","Audiobooks"),kind:"audio",icon:"headphones"},
  {href:reader,title:"22 Reader",detail:t("Dijital kitaplar","E-books"),kind:"reader",icon:"reader"},
 ] as const;
 return <footer className={s.footer} id="fy-footer">
   <div className={s.inner}>
     <div className={s.mast}>
       <a className={s.identity} href={home?"#fy-top":start} aria-label="Figen Yavuz"><strong>figenyavuz.com</strong><small>{t("Yazar · Şair · Yayıncı","Author · Poet · Publisher")}</small></a>
       <a className={s.top} href={home?"#fy-top":"#fy-editorial-top"} aria-label={t("Yukarı çık","Back to top")}>{t("Yukarı çık","Back to top")} <span aria-hidden="true">↑</span></a>
     </div>
     <nav className={s.brands} aria-label={t("Markalar ve yayınlar","Brands and publications")}>
       <a className={s.collection} href={root+"/by-fi-collection/symbol"}>
         <span className={s.collectionThumb}><img src="/figen-yavuz/symbol-trio-transparent.png" alt="" loading="lazy"/></span>
         <span className={s.brandName}><strong>By Fi Collection</strong><small>{t("SYMBOL · Koleksiyonu keşfet","SYMBOL · Explore the collection")}</small></span>
         <span className={s.collectionMark} aria-hidden="true">by fi<small>COLLECTION</small></span>
         <span className={s.circle}><Icon name="arrow" size={16}/></span>
       </a>
       {formats.map(b=><a key={b.kind} className={s.formatTile} data-brand={b.kind} href={b.href}>
         <span className={s.brandIcon}><Icon name={b.icon} size={21}/></span>
         <span className={s.brandName}><strong>{b.title}</strong><small>{b.detail}</small></span>
         <Icon name="chevron" size={15}/>
       </a>)}
       <a className={s.publisher} href={publisherHref}>
         <span className={s.publisherLogo}><img src="/22_yayinevi_logo_1.png" alt="" loading="lazy"/></span>
         <span className={s.brandName}><strong>22 Yayınevi</strong><small>{t("Yayınevini keşfet","Explore the publisher")}</small></span>
         <Icon name="arrow" size={18}/>
       </a>
     </nav>
     <div className={s.links}>
       <nav aria-label="Figen Yavuz"><h3>Figen Yavuz</h3><div>{personal.map(([p,l])=><a key={p} href={root+p}>{l}<Icon name="chevron" size={13}/></a>)}</div></nav>
       <nav aria-label={t("Bilgi ve iletişim","Information and contact")}><h3>{t("Bilgi ve iletişim","Information & contact")}</h3><div>{info.map(l=><a key={l.href} href={l.href}>{l.title}<Icon name="chevron" size={13}/></a>)}</div></nav>
     </div>
     <div className={s.bottom}><small>© {new Date().getFullYear()} Figen Yavuz</small><AgencyCredit english={english}/></div>
   </div>
 </footer>
}
