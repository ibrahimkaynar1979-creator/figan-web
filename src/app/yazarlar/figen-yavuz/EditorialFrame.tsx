import type { ReactNode } from "react";
import styles from "./editorial.module.css";
import AuthorFooter from "./AuthorFooter";
const base="/yazarlar/figen-yavuz";
export default function EditorialFrame({children,section,english=false}:{children:ReactNode;section:string;english?:boolean}){
 const t=(tr:string,en:string)=>english?en:tr;
 const home=base+(english?"/en":"");
 return <main className={styles.shell} id="fy-editorial-top" lang={english?"en":"tr"}>
  <header className={styles.header}>
   <a className={styles.mark} href={home} aria-label={t("Figen Yavuz ana sayfası","Figen Yavuz home")}>Fy</a>
   <a href={home} className={styles.brand}>Figen Yavuz</a>
   <nav aria-label={t("Hızlı bağlantılar","Quick navigation")}>
    <a href={base+"/kitaplar"} aria-current={section==="Kitaplarım"?"page":undefined}>{t("Kitaplar","Books (TR)")}</a>
    <a href={base+"/by-fi-collection"} aria-current={section==="By Fi Collection"?"page":undefined}>By Fi</a>
    <a href={base+"/yazilar"} aria-current={section==="Yazarın Defteri"?"page":undefined}>{t("Yazılar","Journal (TR)")}</a>
    <a href={base+"/iletisim"+(english?"?lang=en":"")} aria-current={section==="İletişim"?"page":undefined}>{t("İletişim","Contact")}</a>
   </nav>
   <div className={styles.langLinks} aria-label={t("Ana sayfa dili","Homepage language")}><a href={base} lang="tr">TR</a><span aria-hidden="true">|</span><a href={base+"/en"} lang="en">EN</a></div>
  </header>
  <div className={styles.inner}>
   <nav className={styles.breadcrumb} aria-label={t("İçerik yolu","Breadcrumb")}><a href={home}>{t("Yazar sitesi","Author website")}</a><span aria-hidden="true">›</span><span aria-current="page">{section}</span></nav>
   {children}
  </div>
  <AuthorFooter english={english}/>
 </main>
}
