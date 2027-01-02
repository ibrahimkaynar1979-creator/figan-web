import prose from "./authorProse.module.css";
import type { ReactNode } from "react";
import styles from "./editorial.module.css";
import BiographyNav from "./BiographyNav";
import AuthorFooter from "./AuthorFooter";
import Icon from "./FigenIcon";
import {publisherHome} from "./authorSeo";
const base="/yazarlar/figen-yavuz";
export default function EditorialFrame({children,section,english=false}:{children:ReactNode;section:string;english?:boolean}){
 const t=(tr:string,en:string)=>english?en:tr;
 const home=base+(english?"/en":"");
 const nav=[{href:base+"/hakkinda",label:t("Hakkımda","About"),section:"Hakkımda"},{href:base+"/kitaplar",label:t("Kitaplarım","Books"),section:"Kitaplarım"},{href:base+"/galeri",label:t("Galeri","Gallery"),section:"Galeri"},{href:base+"/yazilar",label:t("Çalışmalar","Writing"),section:"Yazarın Defteri"},{href:base+"/by-fi-collection/symbol",label:"By Fi Collection",section:"By Fi Collection"},{href:publisherHome,label:"22 Yayınevi",section:"22 Yayınevi"}];
 const menu=[{href:home,label:t("Ana Sayfa","Home"),section:"Ana Sayfa"},...nav,{href:base+"/siirler",label:t("Şiirlerim","Poetry"),section:"Şiirlerim"},{href:base+"/iletisim"+(english?"?lang=en":""),label:t("İletişim","Contact"),section:"İletişim"}];
 return <main className={styles.shell+" "+prose.scope} id="fy-editorial-top" lang={english?"en":"tr"}>
  <div className={styles.masthead}><header className={styles.header}>
   <a href={home} className={styles.brand} aria-label={t("Figen Yavuz ana sayfası","Figen Yavuz home")}>figenyavuz.com</a>
   <nav className={styles.desktopNav} aria-label={t("Ana menü","Main navigation")}>{nav.map(n=><a key={n.href} href={n.href} aria-current={n.section===section?"page":undefined}>{n.label}</a>)}</nav>
   <div className={styles.headerControls}>
    <details className={styles.headerMenu}><summary aria-label={t("Menü","Menu")}><Icon name="menu" size={23}/></summary><nav aria-label={t("Sayfalar","Pages")}>{menu.map(n=><a key={n.href} href={n.href} aria-current={n.section===section?"page":undefined}>{n.label}<Icon name="chevron" size={16}/></a>)}</nav></details>
    <div className={styles.langLinks} aria-label={t("Ana sayfa dili","Homepage language")}><a href={base} lang="tr" aria-current={!english?"true":undefined}>TR</a><span aria-hidden="true">|</span><a href={base+"/en"} lang="en" aria-current={english?"true":undefined}>EN</a></div>
   </div>
  </header></div>
  <div className={styles.inner}>
   <nav className={styles.breadcrumb} aria-label={t("İçerik yolu","Breadcrumb")}><a href={home}>{t("Ana Sayfa","Home")}</a><span aria-hidden="true">›</span><span aria-current="page">{section}</span></nav>
   {children}
  </div>
  <section className={styles.closing} aria-label="Foça ve İzmir">
    <img src="/figen-yavuz/aegean-blue-panorama.webp" alt="Foça sahili ve İzmir Saat Kulesi’nin suluboya tasviri" width={1672} height={941} loading="lazy"/>
    <div className={styles.closingCopy}><p>Foça · İzmir</p><strong>Figen Yavuz</strong><a href={home}>{t("Ana sayfaya dön","Return home")} <Icon name="arrow" size={17}/></a></div>
  </section>
  <AuthorFooter english={english} publisherHref={publisherHome}/>
  <BiographyNav mode="interior" section={section} english={english}/>
 </main>
}
