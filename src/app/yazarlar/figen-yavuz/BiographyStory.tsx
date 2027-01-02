import {proseAlignment} from "./proseAlignment";
import type {AuthorBook} from "../../_data/authors";
import {safeLink,type Content} from "./worldData";
import {authorIntro,biographyChapters,education,timeline,publisherIntro,publisherServices,forthcomingBooks,publishedBooks,poemExcerpt} from "./authorContent";
import styles from "./biographyStory.module.css";
import home from "./page.module.css";
import SymbolCountdown from "./SymbolCountdown";
import SymbolCoverTitle from "./SymbolCoverTitle";
import Icon from "./FigenIcon";
import FeaturedBookPanel from "./FeaturedBookPanel";
import {ArtLinks} from "./AuthorEditorial";
const root="/yazarlar/figen-yavuz";
const art="/figen-yavuz/";
const serviceRoutes=[{href:"/basili-kitap-yayini",icon:"book"},{href:"/e-kitap-yayini",icon:"reader"},{href:"/sesli-kitap",icon:"headphones"},{href:"/#surec",icon:"pen"},{href:"/yazar-sitesi",icon:"user"}] as const;
const [early,first,writing,artistic]=biographyChapters;
const milestones:Record<string,string>={"1993":"#yazarlik","1998":"#ilk-kitap","2016":root+"/kitaplar/figan-ayin-22siydi","2021":root+"/kitaplar/bir-sifacinin-kalp-izi","2022":root+"/kitaplar/bir-sifacinin-parmak-izi","2026":root+"/kitaplar/bir-sifacinin-kanadi","2027":"#by-fi-collection"};
const subheads:Record<string,Record<number,string>>={yazarlik:{1:"Göç ve yeniden başlamak",3:"İlk şiirlerim",5:"Bugünden geçmişe"},"ilk-kitap":{2:"1998 · İlk kitabım"},yolculuk:{1:"Şiirden denemeye"},sanat:{1:"Kendini bulmak",3:"Yaratım ve varoluş",5:"Sanatın doğduğu yer",6:"Karşılıklı keşif",8:"İmgeler ve yaratım"}};
function Paragraphs({chapter,from=0,to}:{chapter:typeof early;from?:number;to?:number}){
 return <>{chapter.paragraphs.slice(from,to).map((p,i)=><div key={i+from} className={styles.paragraph}>{subheads[chapter.id]?.[i+from]&&<h3>{subheads[chapter.id][i+from]}</h3>}<p data-fy-align={proseAlignment(p)}>{p}</p></div>)}</>;
}
function More({chapter,from,label}:{chapter:typeof early;from:number;label:string}){
 return <details className={styles.more}><summary>{label}<span aria-hidden="true"/></summary><div className={styles.moreBody}><Paragraphs chapter={chapter} from={from}/></div></details>;
}
export default function BiographyStory({managed,books,gallery=[],publisherHref="/"}:{managed?:Content;books:AuthorBook[];gallery?:Content[];publisherHref?:string}){
 const featured=books.find(b=>b.featured)||books.find(b=>b.readerUrl||b.audioUrl);
 const historical=publishedBooks.map(item=>({...item,...books.find(b=>b.slug===item.slug)}));
 return <div className={styles.story}>
  <section id="biyografi" className={styles.opening}>
   <div className={styles.openingTitle}><h2>Yazar ve şair kimliği</h2></div>
   <div className={styles.openingText}>{authorIntro.slice(1,3).map((p,i)=><p data-fy-align={proseAlignment(p)} key={i}>{p}</p>)}</div>
  </section>
  <section id="zaman-cizelgesi" className={styles.chronicle} aria-label="Yazarlık yolculuğu">
   <div className={styles.chronicleTitle}><h2>Bir Yazarlık Yolculuğu</h2></div>
   <ol className={styles.timeline}>{timeline.map(item=><li key={item.title} className={item.title==="By Fi Collection · SYMBOL"?styles.planned:undefined}><a href={item.title==="Arayışın Yolculuğu"?root+"/kitaplar/arayisin-yolculugu":milestones[item.year]}><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.title==="By Fi Collection · SYMBOL"?"Planlanan lansman · 19 Şubat 2027":item.description}</p></div><span className={styles.timelineArrow} aria-hidden="true">→</span></a></li>)}</ol>
  </section>
  <div className={styles.spread}>
   <section id="yazarlik" className={styles.early}>
    <div className={styles.chapterHeading}><time>1993</time><h2>{early.title}</h2></div>
    <div className={styles.chapterText}><Paragraphs chapter={early} to={2}/><More chapter={early} from={2} label="Yazarlık hikâyemin devamı"/></div>
   </section>
   <section id="ilk-kitap" className={styles.first}>
    <div className={styles.firstNarrative}><div className={styles.chapterHeading}><time>1998</time><h2>{first.title}</h2></div><p className={styles.firstDate}>{first.paragraphs[2]}</p><Paragraphs chapter={first} to={1}/><details className={styles.more}><summary>İlk kitabımın hikâyesi<span aria-hidden="true"/></summary><div className={styles.moreBody}><Paragraphs chapter={first} from={1} to={2}/><Paragraphs chapter={first} from={3}/></div></details></div>
    <aside className={styles.poem} aria-label="Şiirlerim"><h3>19 yaşımda kaleme aldığım bir şiirden</h3><figure><blockquote>{poemExcerpt}</blockquote><figcaption>Figen Yavuz</figcaption></figure><a href={root+"/siirler"} className={styles.textLink}>Seçili şiirler <span aria-hidden="true">→</span></a></aside>
   </section>
  </div>
  <section id="yolculuk" className={styles.reflect}>
   <div className={styles.pull}><figure><blockquote>{writing.paragraphs[2]}</blockquote><figcaption>Figen Yavuz</figcaption></figure></div>
   <div className={styles.reflectText}><h2>{writing.title}</h2><Paragraphs chapter={writing} to={2}/></div>
  </section>
  <section id="sanat" className={styles.artSection}>
   <div className={styles.artHeader}><h2>Sanatsal ve düşünsel yaklaşımım</h2><div className={styles.artReading}><p className={styles.artLead} data-fy-align={proseAlignment(artistic.paragraphs[0])}>{artistic.paragraphs[0]}</p><Paragraphs chapter={artistic} from={1} to={2}/><More chapter={artistic} from={2} label="Sanat ve düşünce yolculuğumun devamı"/></div></div>
   <div className={styles.artIndex}>
    <div className={styles.artIndexHeading}><h2>Sanatsal çalışmalarım</h2><a href={root+"/galeri"} className={styles.textLink}>Galeriyi keşfedin <span aria-hidden="true">→</span></a></div>
    <ArtLinks artworks={gallery.filter(g=>g.kind==="gallery"&&g.published&&safeLink(g.image)).map(g=>({title:g.title,image:safeLink(g.image)!,category:g.category||""}))}/>
   </div>
  </section>
  <section id="by-fi-collection" className={styles.collectionFeature} aria-labelledby="biography-symbol-title">
   <div className={`${home.world} ${home.embeddedWorld}`}><div className={`${home.content} ${home.embeddedContent}`}>
    <div className={`${home.collectionSection} ${home.transparentCollection}`}>
     <div className={home.pinhanHero}>
      <div className={home.pinhanVisual}>
       <SymbolCountdown/>
       <div className={home.pinhanScene}><img src={art+"symbol-trio-transparent.png"} width={1536} height={1024} alt="By Fi Collection SYMBOL serisinin üç kitabı" loading="lazy"/></div>
      </div>
      <div className={home.pinhanIdentity}><SymbolCoverTitle id="biography-symbol-title"/></div>
      <div className={home.pinhanActions}>
       <a className={`${home.pinhanContact} ${home.signatureGold}`} href={root+"/by-fi-collection/symbol"}><span className={home.pinhanContactIcon}><Icon name="compass" size={22}/></span><span><strong>Koleksiyonu keşfet</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
       <a className={`${home.pinhanContact} ${home.signatureGreen}`} href={root+"/iletisim?konu=symbol"}><span className={home.pinhanContactIcon}><Icon name="mail" size={22}/></span><span><strong>Koleksiyon hakkında bilgi al</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
      </div>
     </div>
    </div>
   </div></div>
  </section>
  <section id="kitap-gecmisi" className={styles.books} aria-label="Edebî eserlerim">
   <h2 className={styles.booksTitle}>Kitaplarım</h2><div className={styles.bookShelf}><h2>Yayımlanmış kitaplarım</h2><div className={styles.bookList}>{historical.map(b=><a key={b.slug} href={root+"/kitaplar/"+b.slug}>{b.cover?<img className={styles.bookThumb} src={b.cover} alt="" loading="lazy"/>:<time>{b.year}</time>}<div><h3>{b.title}</h3><p>{[b.cover&&b.year,b.genre,b.publisher].filter(Boolean).join(" · ")}</p></div><span aria-hidden="true">→</span></a>)}</div></div>
   <div className={styles.upcoming}><h2>Hazırlanmakta olan eserler</h2><ul>{forthcomingBooks.map(title=><li key={title}><h3>{title}</h3><p>Hazırlık aşamasında</p></li>)}</ul></div>
   {featured&&<div className={styles.featuredBookEmbed}><div className={`${home.world} ${home.embeddedWorld}`}><div className={`${home.content} ${home.embeddedContent}`}><FeaturedBookPanel book={featured}/></div></div></div>}<a href={root+"/kitaplar"} className={styles.gold}>Tüm kitaplarım ve dijital yayınlarım <span aria-hidden="true">→</span></a>
  </section>
  <section id="egitim" className={styles.education}>
   <h2>Eğitim ve Yetkinlikler</h2>
   <div className={styles.credentials}>{[
    {title:"Akademik ve mesleki eğitim",items:[education[0],education[2],education[4]]},
    {title:"Kişisel araştırma alanları",items:[education[1],education[3]]}
   ].map(group=><div className={styles.credentialGroup} key={group.title}><h3 className={styles.groupTitle}>{group.title}</h3>{group.items.map(item=><article key={item.title}><h4>{item.title}</h4><ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul></article>)}</div>)}</div>
   <p className={styles.note}>Spiritüel ve enerji çalışmaları, Figen Yavuz’un kişisel eğitimleri ve araştırma alanlarıdır; tıbbi bir tedavi iddiası taşımaz.</p>
  </section>
  <section id="yayincilik" className={styles.publisher}>
   <div className={styles.publisherHeading}><p data-fy-align="display">Kurucu ortak · Yayıncı</p><h2 className={styles.publisherLogo}><img src="/22_yayinevi_logo_1.png" alt="22 Yayınevi" width={420} height={140} loading="lazy"/></h2><a className={styles.primary} href={publisherHref}>22 Yayınevi’ni keşfedin <span aria-hidden="true">→</span></a></div>
   <div className={styles.publisherBody}><p data-fy-align={proseAlignment(publisherIntro)}>{publisherIntro}</p><ul>{publisherServices.map((service,i)=><li key={service}><a className={styles.publisherService} href={publisherHref.replace(/\/$/,"")+serviceRoutes[i].href}><Icon name={serviceRoutes[i].icon} size={20}/><span>{service}</span><Icon name="arrow" size={17}/></a></li>)}</ul><p>Temel çalışma alanımız, yazarların eserlerini yayıma hazırlamak, farklı yayın formatlarında okuyucularla buluşturmak ve yazarlık yolculuklarını desteklemektir.</p></div>
  </section>
  {managed?.body&&<section className={styles.managed}><h2>{managed.title}</h2>{managed.body.split(/\n\s*\n/).filter(Boolean).map((p,i)=><p data-fy-align={proseAlignment(p)} key={i}>{p}</p>)}</section>}
  <nav className={styles.endLinks} aria-label="Figen Yavuz eserleri"><a className={styles.textLink} href={root+"/kitaplar"}>Kitaplarım →</a><a className={styles.textLink} href={root+"/galeri"}>Sanatsal çalışmalarım →</a><a className={styles.textLink} href={root+"/yazilar"}>Yazarın Defteri →</a></nav>
 </div>
}

