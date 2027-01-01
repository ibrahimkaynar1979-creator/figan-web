import s from "./authorFooter.module.css";
import AgencyCredit from "./AgencyCredit";
const root="/yazarlar/figen-yavuz";
export default function AuthorFooter({english=false,home=false,publisherHref="/",reader="/oku/bir-sifacinin-kanadi",audio="/dinle/bir-sifacinin-kanadi"}:{english?:boolean;home?:boolean;publisherHref?:string;reader?:string;audio?:string}){
 const t=(tr:string,en:string)=>english?en:tr;
 const start=root+(english?"/en":"");
 const personal=[["/hakkinda",t("Hakkımda","About (TR)")],["/kitaplar",t("Kitaplarım","Books (TR)")],["/siirler",t("Şiirlerim","Poetry (TR)")],["/yazilar",t("Yazarın Defteri","Journal (TR)")],["/galeri",t("Galeri","Gallery (TR)")],["/iletisim"+(english?"?lang=en":""),t("İletişim","Contact")]];
 return <footer className={s.footer} id="fy-footer">
   <div className={s.inner}>
     <a className={s.identity} href={home?"#fy-top":start} aria-label="Figen Yavuz"><span className={s.mark} aria-hidden="true">F<i>Y</i></span><strong>Figen Yavuz</strong><small>{t("Yazar · Şair · Yayıncı","Author · Poet · Publisher")}</small></a>
     <div className={s.links}>
       <nav aria-label={t("Figen Yavuz","Figen Yavuz")}><h3>Figen Yavuz</h3>{personal.map(([p,l])=><a key={p} href={root+p}>{l}</a>)}</nav>
       <nav aria-label={t("Markalar ve yayınlar","Brands and publications")}><h3>{t("Markalar ve yayınlar","Brands & publications")}</h3><a href={root+"/by-fi-collection/symbol"}>By Fi Collection</a><a href={publisherHref}>22 Yayınevi</a><a href={reader}>22 Reader</a><a href={audio}>22 Audio</a><a href={root+"/bulten"}>{t("Bülten","Newsletter (TR)")}</a></nav>
       <nav aria-label={t("Bilgi","Information")}><h3>{t("Bilgi","Information")}</h3><a href={root+"/etkinlikler"}>{t("Etkinlikler","Events (TR)")}</a><a href={root+"/basin"}>{t("Basın","Press (TR)")}</a><a href="/gizlilik">{t("Gizlilik","Privacy (TR)")}</a><a href="mailto:info@22yayinevi.com">E-posta</a></nav>
     </div>
     <div className={s.bottom}><small>© {new Date().getFullYear()} Figen Yavuz</small><a href={home?"#fy-top":"#fy-editorial-top"}>{t("Yukarı çık","Back to top")} <span aria-hidden="true">↑</span></a></div>
   </div>
   <AgencyCredit english={english}/>
 </footer>
}
