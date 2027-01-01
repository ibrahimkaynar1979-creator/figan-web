import type { ReactNode } from "react";
import styles from "./editorial.module.css";
import AuthorFooter from "./AuthorFooter";
import {publisherHome} from "./authorSeo";
const base="/yazarlar/figen-yavuz";
export default function EditorialFrame({children,section,english=false}:{children:ReactNode;section:string;english?:boolean}){
 const t=(tr:string,en:string)=>english?en:tr;
 const home=base+(english?"/en":"");
 return <main className={styles.shell} id="fy-editorial-top" lang={english?"en":"tr"}>
  <header className={styles.header}>
   <a href={home} className={styles.brand} aria-label={t("Figen Yavuz ana sayfası","Figen Yavuz home")}>figenyavuz.com</a>
   <nav aria-label={t("Hızlı bağlantılar","Quick navigation")}>
    <a href={base+"/hakkinda"} aria-current={section==="Hakkımda"?"page":undefined}>{t("Hakkımda","About (TR)")}</a>
    <a href={base+"/kitaplar"} aria-current={section==="Kitaplarım"?"page":undefined}>{t("Kitaplar","Books (TR)")}</a>
    <a href={base+"/by-fi-collection/symbol"} aria-current={section==="By Fi Collection"?"page":undefined}>By Fi</a>
    <a href={base+"/galeri"} aria-current={section==="Galeri"?"page":undefined}>{t("Galeri","Gallery (TR)")}</a>
    <a href={base+"/siirler"} aria-current={section==="Şiirlerim"?"page":undefined}>{t("Şiirler","Poetry (TR)")}</a>
    <a href={base+"/yazilar"} aria-current={section==="Yazarın Defteri"?"page":undefined}>{t("Yazılar","Journal (TR)")}</a>
    <a href={base+"/iletisim"+(english?"?lang=en":"")} aria-current={section==="İletişim"?"page":undefined}>{t("İletişim","Contact")}</a>
   </nav>
   <div className={styles.langLinks} aria-label={t("Ana sayfa dili","Homepage language")}><a href={base} lang="tr">TR</a><span aria-hidden="true">|</span><a href={base+"/en"} lang="en">EN</a></div>
  </header>
  <div className={styles.inner}>
   <nav className={styles.breadcrumb} aria-label={t("İçerik yolu","Breadcrumb")}><a href={home}>{t("Yazar sitesi","Author website")}</a><span aria-hidden="true">›</span><span aria-current="page">{section}</span></nav>
   {children}
  </div>
  <AuthorFooter english={english} publisherHref={publisherHome}/>
 </main>
}
