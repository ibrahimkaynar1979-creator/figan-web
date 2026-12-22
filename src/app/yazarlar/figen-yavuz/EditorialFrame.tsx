import type { ReactNode } from "react";
import styles from "./editorial.module.css";
const base="/yazarlar/figen-yavuz";
export default function EditorialFrame({children,section,english=false}:{children:ReactNode;section:string;english?:boolean}){
  return <main className={styles.shell} lang={english?"en":"tr"}>
    <header className={styles.header}><a className={styles.mark} href={base+(english?"/en":"")} aria-label="Figen Yavuz">Fy</a><a href={base+(english?"/en":"")} className={styles.brand}>Figen Yavuz</a><nav aria-label={english?"Quick navigation":"Hızlı bağlantılar"}><a href={base+"/kitaplar"}>{english?"Books":"Kitaplar"}</a><a href={base+"/by-fi-collection"}>By Fi</a><a href={base+"/yazilar"}>{english?"Writing":"Yazılar"}</a><a href={base+"/iletisim"+(english?"?lang=en":"")}>{english?"Contact":"İletişim"}</a></nav></header>
    <div className={styles.inner}>
      <nav className={styles.breadcrumb} aria-label={english?"Breadcrumb":"İçerik yolu"}><a href={base+(english?"/en":"")}>{english?"Author website":"Yazar sitesi"}</a><span aria-hidden="true">›</span><span>{section}</span></nav>
      {children}
    </div>
    <footer className={styles.footer}><a href={base+(english?"/en":"")} className={styles.mark}>Fy</a><span>Figen Yavuz · {english?"Author · Poet · Publisher":"Yazar · Şair · Yayıncı"}</span><a href={base+"/hakkinda"}>{english?"About (TR)":"Hakkında"}</a><a href={base+"/galeri"}>{english?"Gallery":"Galeri"}</a><a href={base+"/etkinlikler"}>{english?"Events":"Etkinlikler"}</a><a href={base+"/basin"}>{english?"Press":"Basın"}</a><a href={base+"/bulten"}>{english?"Newsletter":"Bülten"}</a><a href="/gizlilik">{english?"Privacy":"Gizlilik"}</a><a href="/">{english?"22 Publishing":"22 Yayınevi"}</a></footer>
  </main>
}
