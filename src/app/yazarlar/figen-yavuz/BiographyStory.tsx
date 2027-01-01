import type {AuthorBook} from "../../_data/authors";
import type {Content} from "./worldData";
import {authorIntro,biographyChapters,education,timeline,publisherIntro,publisherServices,forthcomingBooks,artCategories,publishedBooks,poemExcerpt} from "./authorContent";
import styles from "./biographyStory.module.css";
const root="/yazarlar/figen-yavuz";
const art="/figen-yavuz/";
const [early,first,writing,artistic]=biographyChapters;
const subheads:Record<string,Record<number,string>>={yazarlik:{1:"Göç ve yeniden başlamak",3:"İlk şiirlerim",5:"Bugünden geçmişe"},"ilk-kitap":{2:"1998 · İlk kitabım"},yolculuk:{1:"Şiirden denemeye"},sanat:{1:"Kendini bulmak",3:"Yaratım ve varoluş",5:"Sanatın doğduğu yer",6:"Karşılıklı keşif",8:"İmgeler ve yaratım"}};
function Paragraphs({chapter,from=0,to}:{chapter:typeof early;from?:number;to?:number}){
 return <>{chapter.paragraphs.slice(from,to).map((p,i)=><div key={i+from} className={styles.paragraph}>{subheads[chapter.id]?.[i+from]&&<h3>{subheads[chapter.id][i+from]}</h3>}<p>{p}</p></div>)}</>;
}
function More({chapter,from,label}:{chapter:typeof early;from:number;label:string}){
 return <details className={styles.more}><summary>{label}<span aria-hidden="true"/></summary><div className={styles.moreBody}><Paragraphs chapter={chapter} from={from}/></div></details>;
}
function Art({name,className=""}:{name:string;className?:string}){
 return <div className={styles.art+" "+className} aria-hidden="true"><img src={art+name} alt="" width={768} height={512} loading="lazy"/></div>;
}
export default function BiographyStory({managed,books,publisherHref="/"}:{managed?:Content;books:AuthorBook[];publisherHref?:string}){
 const historical=publishedBooks.map(item=>({...item,...books.find(b=>b.slug===item.slug)}));
 return <div className={styles.story}>
  <section id="biyografi" className={styles.opening}>
   <div className={styles.openingTitle}><h2>Yazar ve <br/>şair kimliği</h2><Art name="editorial-foca.webp" className={styles.foca}/></div>
   <div className={styles.openingText}>{authorIntro.slice(1,3).map((p,i)=><p key={i}>{p}</p>)}</div>
  </section>
  <section id="zaman-cizelgesi" className={styles.chronicle} aria-label="Yazarlık yolculuğu">
   <div className={styles.chronicleTitle}><h2>Bir Yazarlık <br/>Yolculuğu</h2><Art name="editorial-literature.webp" className={styles.literature}/></div>
   <ol className={styles.timeline}>{timeline.map(item=><li key={item.year} className={item.year==="2027"?styles.planned:undefined}><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.year==="2027"?"Planlanan lansman · 19 Şubat 2027":item.description}</p></div></li>)}</ol>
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
   <div className={styles.artHeader}><div><h2>Sanatsal ve düşünsel yaklaşımım</h2><p className={styles.artLead}>{artistic.paragraphs[0]}</p></div><Art name="editorial-symbols.webp" className={styles.symbols}/></div>
   <div className={styles.artReading}><Paragraphs chapter={artistic} from={1} to={2}/><More chapter={artistic} from={2} label="Sanat ve düşünce yolculuğumun devamı"/></div>
   <div className={styles.artSpread}>
    <div className={styles.collection}>
     <a href={root+"/by-fi-collection/symbol"} className={styles.collectionVisual}><img src={art+"symbol-collection-2027.webp"} alt="By Fi Collection SYMBOL kitap koleksiyonu" loading="lazy"/></a>
     <div className={styles.collectionCaption}><h3>By Fi Collection</h3><a href={root+"/by-fi-collection/symbol"} className={styles.primary}>SYMBOL koleksiyonunu keşfedin <span aria-hidden="true">→</span></a></div>
    </div>
    <div className={styles.artIndex}><h3>Sanatsal çalışmalarım</h3><div className={styles.artLinks}>{artCategories.map(c=><a key={c.slug} href={root+"/galeri/"+c.slug}><div><h3>{c.title}</h3><p>{c.summary}</p></div><span aria-hidden="true">→</span></a>)}</div></div>
   </div>
  </section>
  <section id="kitap-gecmisi" className={styles.books} aria-label="Edebî eserlerim">
   <div className={styles.bookShelf}><h2>Yayımlanmış kitaplarım</h2><div className={styles.bookList}>{historical.map(b=><a key={b.slug} href={root+"/kitaplar/"+b.slug}><time>{b.year}</time><div><h3>{b.title}</h3><p>{[b.genre,b.publisher].filter(Boolean).join(" · ")}</p></div><span aria-hidden="true">→</span></a>)}</div></div>
   <div className={styles.upcoming}><h2>Hazırlanmakta olan eserler</h2><ul>{forthcomingBooks.map((title,i)=><li key={title}><h3>{title}</h3><p>{i===0?"Basılı yayın hazırlığında":"Hazırlık aşamasında"}</p></li>)}</ul></div>
   <a href={root+"/kitaplar"} className={styles.gold}>Tüm kitaplarım ve dijital yayınlarım <span aria-hidden="true">→</span></a>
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
   <div className={styles.publisherHeading}><img className={styles.publisherLogo} src="/22_yayinevi_logo_1.webp" alt="" loading="lazy"/><p>Kurucu ortak · Yayıncı</p><h2>22 Yayınevi</h2><a className={styles.primary} href={publisherHref}>22 Yayınevi’ni keşfedin <span aria-hidden="true">→</span></a></div>
   <div className={styles.publisherBody}><p>{publisherIntro}</p><ul>{publisherServices.map(service=><li key={service}>{service}</li>)}</ul><p>Temel çalışma alanımız, yazarların eserlerini yayıma hazırlamak, farklı yayın formatlarında okuyucularla buluşturmak ve yazarlık yolculuklarını desteklemektir.</p></div>
  </section>
  {managed?.body&&<section className={styles.managed}><h2>{managed.title}</h2>{managed.body.split(/\n\s*\n/).filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</section>}
  <nav className={styles.endLinks} aria-label="Figen Yavuz eserleri"><a className={styles.textLink} href={root+"/kitaplar"}>Kitaplarım →</a><a className={styles.textLink} href={root+"/galeri"}>Sanatsal çalışmalarım →</a><a className={styles.textLink} href={root+"/yazilar"}>Yazarın Defteri →</a></nav>
 </div>
}
