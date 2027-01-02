import prose from "./authorProse.module.css";
import {preload} from "react-dom";
import type {AuthorProfile} from "../../_data/authors";
import type {Content} from "./worldData";
import BiographyStory from "./BiographyStory";
import BiographyNav from "./BiographyNav";
import AuthorFooter from "./AuthorFooter";
import styles from "./biographyPage.module.css";
const root="/yazarlar/figen-yavuz";
const nav=[{href:root+"/hakkinda",label:"Hakkımda"},{href:root+"/kitaplar",label:"Kitaplarım"},{href:root+"/galeri",label:"Galeri"},{href:root+"/yazilar",label:"Çalışmalar"},{href:root+"/by-fi-collection/symbol",label:"By Fi Collection"}];
const menu=[{href:root,label:"Ana Sayfa"},...nav,{href:root+"/siirler",label:"Şiirlerim"},{href:root+"/iletisim",label:"İletişim"}];
export default function BiographyPage({author,managed,gallery=[],publisherHref}:{author:AuthorProfile;managed?:Content;gallery?:Content[];publisherHref:string}){
 preload("/figen-yavuz/portrait-profile-transparent.png",{as:"image",fetchPriority:"high"});
 const book=author.books.find(b=>b.featured)||author.books[0];
 return <main id="fy-editorial-top" lang="tr" className={styles.page+" "+prose.scope}>
  <div className={styles.masthead}>
    <header className={styles.header}>
      <a href={root} className={styles.brand} aria-label="Figen Yavuz ana sayfası">figenyavuz.com</a>
      <nav className={styles.desktopNav} aria-label="Ana menü">{nav.map(item=><a key={item.href} href={item.href} aria-current={item.href===root+"/hakkinda"?"page":undefined}>{item.label}</a>)}<a href={publisherHref}>22 Yayınevi</a></nav>
      <div className={styles.headerControls}>
       <details className={styles.mobileMenu}><summary aria-label="Menü"><svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></summary><nav aria-label="Sayfalar">{menu.map(item=><a key={item.href} href={item.href} aria-current={item.href===root+"/hakkinda"?"page":undefined}>{item.label}<span aria-hidden="true">›</span></a>)}<a href={publisherHref}>22 Yayınevi<span aria-hidden="true">›</span></a></nav></details>
       <div className={styles.languages}><span aria-label="Türkçe" aria-current="true">TR</span><span aria-hidden="true">|</span><a href={root+"/en"} lang="en" aria-label="English homepage">EN</a></div>
      </div>
    </header>
    <div className={styles.heroWrap}>
      <nav className={styles.breadcrumb} aria-label="İçerik yolu"><a href={root}>Ana Sayfa</a><span aria-hidden="true">›</span><span aria-current="page">Hakkımda</span></nav>
      <section className={styles.hero} aria-label="Figen Yavuz hakkında">
       <div className={styles.portrait}><img src="/figen-yavuz/portrait-profile-transparent.png" alt="Figen Yavuz’un Foça suluboya silueti önündeki profil portresi" width={1024} height={1536} fetchPriority="high" loading="eager" decoding="async"/></div>
       <div className={styles.heroCopy}>
        <span className={styles.role}>YAZAR · ŞAİR · YAYINCI</span>
        <h1>Figen Yavuz</h1>
        <p data-fy-align="display" className={styles.heroSubtitle}>Yazarlık ve sanat yolculuğum</p>
        <p className={styles.intro}>{author.bio}</p>
        <p data-fy-align="display" className={styles.roles}>22 Yayınevi’nin kurucu ortağı · Ressam · Mandala ve sembol sanatçısı</p>
        <div className={styles.heroActions}><a className={styles.primary} href="#zaman-cizelgesi"><span>Yazarlık yolculuğum</span><span aria-hidden="true">↓</span></a><a className={styles.gold} href="#kitap-gecmisi"><span>Kitaplarım</span><span aria-hidden="true">↓</span></a></div>
        <a className={styles.contact} href={root+"/iletisim"}>İletişime geçin <span aria-hidden="true">→</span></a>
       </div>
      </section>
    </div>
  </div>
  <div className={styles.watercolorStory}><div className={styles.story}>
    
    <BiographyStory managed={managed} gallery={gallery} books={author.books} publisherHref={publisherHref}/>
  </div></div>
  <section id="foca-izmir" className={styles.closing} aria-label="Foça ve İzmir">
    <img src="/figen-yavuz/aegean-blue-panorama.webp" alt="Foça sahilinin taş evleri, tekneleri ve İzmir Saat Kulesi’nin suluboya tasviri" width={1672} height={941} loading="lazy"/>
    <div className={styles.closingCopy}><p>Foça · İzmir</p><strong>Figen Yavuz</strong><a href={root}>Ana sayfaya dön <span aria-hidden="true">→</span></a></div>
  </section>
  <AuthorFooter publisherHref={publisherHref} reader={book?.readerUrl} audio={book?.audioUrl}/>
  <BiographyNav/>
 </main>;
}

