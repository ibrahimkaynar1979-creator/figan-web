import {proseAlignment} from "./proseAlignment";
import {authorIntro,authorQuote,biographyChapters,education,timeline,poemExcerpt,publisherIntro,publisherServices,forthcomingBooks,artCategories,publishedBooks} from "./authorContent";
import type {Content} from "./worldData";
import type {AuthorBook} from "../../_data/authors";
import styles from "./authorEditorial.module.css";
import Icon from "./FigenIcon";
const root="/yazarlar/figen-yavuz";
const chapterReading:Record<string,{lead:number;headings:Record<number,string>;more:string}>={
 yazarlik:{lead:3,headings:{1:"Göç ve yeniden başlamak",3:"İlk şiirlerim",5:"Bugünden geçmişe"},more:"Yazarlık hikâyemin devamı"},
 "ilk-kitap":{lead:4,headings:{2:"1998 · İlk kitabım"},more:""},
 yolculuk:{lead:3,headings:{1:"Şiirden denemeye"},more:""},
 sanat:{lead:3,headings:{1:"Kendini bulmak",3:"Yaratım ve varoluş",5:"Sanatın doğduğu yer",6:"Karşılıklı keşif",8:"İmgeler ve yaratım"},more:"Sanat ve düşünce yolculuğumun devamı"}
};
function ChapterReading({chapter}:{chapter:typeof biographyChapters[number]}){
 const config=chapterReading[chapter.id];
 const render=(p:string,j:number)=><div className={styles.readingParagraph} key={j}>{config?.headings[j]&&<h3>{config.headings[j]}</h3>}<p data-fy-align={proseAlignment(p)}>{p}</p></div>;
 if(!config||chapter.paragraphs.length<=config.lead)return <>{chapter.paragraphs.map(render)}</>;
 return <>{chapter.paragraphs.slice(0,config.lead).map(render)}<details className={styles.readMore}><summary>{config.more}<span className={styles.readMoreIcon} aria-hidden="true"/></summary><div className={styles.readMoreBody}>{chapter.paragraphs.slice(config.lead).map((p,j)=>render(p,j+config.lead))}</div></details></>;
}
export function Timeline({english=false}:{english?:boolean}){
 return <section id="zaman-cizelgesi" className={styles.section} aria-label={english?"Literary journey":"Yazarlık yolculuğu"}><h2>{english?"A literary journey":"Bir Yazarlık Yolculuğu"}</h2><ol className={styles.timeline}>{timeline.map(item=><li key={item.title}><time>{item.year}</time><div><h3>{item.title==="Yazıyla ilk buluşma"&&english?item.en:item.title}</h3><p>{english?item.en:item.description}</p></div></li>)}</ol></section>;
}
export function Quote({english=false}:{english?:boolean}){return <figure className={styles.quote}><blockquote>{english?"In my literature, words exist not merely to tell, but to provoke thought, evoke feeling and leave a mark within a person.":authorQuote}</blockquote><figcaption>Figen Yavuz</figcaption></figure>}
export function Education({compact=false,english=false}:{compact?:boolean;english?:boolean}){
 return <section id="egitim" className={styles.section}><h2>{english?"Education and artistic practice":"Eğitim ve Yetkinlikler"}</h2><div className={styles.education}>{education.map((item,i)=><article key={item.title}><h3>{english?item.en:item.title}</h3>{compact?<p>{english?item.shortEn:item.short}</p>:<ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul>}</article>)}</div>{!compact&&<p className={styles.note}>Spiritüel ve enerji çalışmaları, Figen Yavuz’un kişisel eğitimleri ve araştırma alanlarıdır; tıbbi bir tedavi iddiası taşımaz.</p>}</section>;
}
export function BiographyOverview({english=false}:{english?:boolean}){
 return <div className={styles.overview}><Timeline english={english}/><Quote english={english}/><Education compact english={english}/><a className={styles.textButton} href={root+"/hakkinda"}>{english?"Read the complete biography (Turkish)":"Biyografinin tamamını okuyun"} <span aria-hidden="true">→</span></a></div>
}
export function BiographyBody({managed,books,publisherHref="/",premium=false}:{managed?:Content;books:AuthorBook[];publisherHref?:string;premium?:boolean}){
 return <div className={premium?styles.biography+" "+styles.premium:styles.biography}>
 <section id="biyografi" className={styles.intro}><h2>Yazar ve şair kimliğim</h2><div>{authorIntro.slice(1).map(p=><p data-fy-align={proseAlignment(p)} key={p}>{p}</p>)}</div></section>
 {!premium&&<nav className={styles.chapterNav} aria-label="Biyografi içindekiler">{[...biographyChapters.map(c=>({id:c.id,title:c.title})),{id:"kitap-gecmisi",title:"Kitaplarım"},{id:"egitim",title:"Eğitim ve yetkinlikler"},{id:"yayincilik",title:"22 Yayınevi"}].map(c=><a key={c.id} href={"#"+c.id}>{c.title}</a>)}</nav>}
 <Timeline/>
 {biographyChapters.map((chapter,i)=><section key={chapter.id} id={chapter.id} className={styles.chapter} data-chapter={chapter.id}><div className={styles.chapterSide}><h2>{chapter.title}</h2>{premium&&chapter.id==="sanat"&&<a className={styles.artFeature} href={root+"/by-fi-collection/symbol"}><img className={styles.chapterImage} src="/figen-yavuz/symbol-collection-2027.webp" alt="By Fi Collection SYMBOL kitap koleksiyonu" loading="lazy"/><span>By Fi Collection <span aria-hidden="true">→</span></span></a>}{premium&&chapter.id==="sanat"&&<div className={styles.galleryRoutes}>{artCategories.map(c=><a key={c.slug} href={root+"/galeri/"+c.slug}>{c.title}<span aria-hidden="true">→</span></a>)}</div>}</div><div className={styles.chapterText}>{premium?<ChapterReading chapter={chapter}/>:chapter.paragraphs.map((p,j)=><p data-fy-align={proseAlignment(p)} key={j}>{p}</p>)}{i===1&&<div className={styles.inlineLink}><a className={styles.textButton} href={root+"/siirler"}>İlk dönem şiirlerimden bir seçki <span aria-hidden="true">→</span></a></div>}</div></section>)}
 <section id="kitap-gecmisi" className={styles.biographyBooks} aria-label="Edebî eserlerim"><BookCatalog books={books}/><div className={styles.linkRow}><a className={styles.textButton} href={root+"/kitaplar"}>Tüm kitaplarım ve dijital yayınlarım →</a></div></section>
 <Quote/><Education/>
 <section id="yayincilik" className={styles.publisher}><div><span>Kurucu ortak · Yayıncı</span><h2>22 Yayınevi</h2><p data-fy-align={proseAlignment(publisherIntro)}>{publisherIntro}</p><ul>{publisherServices.map(service=><li key={service}>{service}</li>)}</ul><p>Temel çalışma alanımız, yazarların eserlerini yayıma hazırlamak, farklı yayın formatlarında okuyucularla buluşturmak ve yazarlık yolculuklarını desteklemektir.</p><a href={publisherHref}>22 Yayınevi’ni keşfedin <span aria-hidden="true">→</span></a></div></section>
 {managed?.body&&<section className={styles.chapter}><h2>{managed.title}</h2>{managed.body.split(/\n\s*\n/).filter(Boolean).map((p,i)=><p data-fy-align={proseAlignment(p)} key={i}>{p}</p>)}</section>}
 <div className={styles.linkRow}><a className={styles.textButton} href={root+"/kitaplar"}>Kitaplarım →</a><a className={styles.textButton} href={root+"/galeri"}>Sanatsal çalışmalarım →</a><a className={styles.textButton} href={root+"/yazilar"}>Yazarın Defteri →</a></div>
 </div>;
}
export function BookCatalog({books,english=false}:{books:AuthorBook[];english?:boolean}){
 const historical=publishedBooks.map(p=>books.find(b=>b.slug===p.slug)).filter((b):b is AuthorBook=>Boolean(b));
 return <div className={styles.catalog}><section className={styles.section}><h2>{english?"Published books":"Yayımlanmış kitaplarım"}</h2><div className={styles.bookList}>{historical.map(b=><a href={root+"/kitaplar/"+b.slug} key={b.slug} className={styles.bookRow}><time>{b.year}</time><div><h3>{b.title}</h3><p>{[english?publishedBooks.find(p=>p.slug===b.slug)?.genreEn||b.genre:b.genre,b.publisher].filter(Boolean).join(" · ")}</p></div><span aria-hidden="true">→</span></a>)}</div></section><section className={styles.section}><h2>{english?"Works in progress":"Hazırlanmakta olan eserler"}</h2><div className={styles.upcoming}>{forthcomingBooks.map(title=><article key={title}><h3>{title}</h3><p>{english?"In preparation":"Hazırlık aşamasında"}</p></article>)}</div></section></div>
}
export function ArtLinks({english=false,artworks=[]}:{english?:boolean;artworks?:{title:string;image:string;category:string}[]}){
 const icons=["gallery","mandala","diamond","pen"] as const;
 return <div className={styles.artLinks}>{artCategories.map((c,i)=>{const work=artworks.find(g=>[c.category,c.title,c.slug].some(v=>v.toLocaleLowerCase("tr")===g.category.toLocaleLowerCase("tr")));return <a key={c.slug} href={root+"/galeri/"+c.slug}><span className={styles.artIcon}>{work?<img src={work.image} alt={work.title} loading="lazy"/>:<Icon name={icons[i]} size={29}/>}</span><div><h3>{english?c.en:c.title}</h3><p>{english?c.summaryEn:c.summary}</p></div><span className={styles.artArrow}><Icon name="arrow" size={18}/></span></a>})}</div>
}
export function PoetryExcerpt({compact=false,english=false}:{compact?:boolean;english?:boolean}){return <article className={styles.poetry}><h2>{english?"From a poem I wrote at nineteen":"19 yaşımda kaleme aldığım bir şiirden"}</h2>{!compact&&<p>Aşağıdaki şiir, 19 yaşında kaleme aldığım şiirlerden biridir. Bugünkü edebî bakışımla değerlendirdiğimde toyca bulduğum bu şiiri, yazarlık yolculuğumun o dönemini yansıtması açısından özellikle korumak istiyorum.</p>}<figure className={styles.quote} lang="tr"><blockquote>{poemExcerpt}</blockquote><figcaption>Figen Yavuz</figcaption></figure><div className={styles.linkRow}><a className={styles.textButton} href={root+(compact?"/siirler":"/kitaplar/suskunlugun-parcasi")}>{compact?(english?"Selected poetry":"Seçili şiirler"):"Suskunluğun Parçası"} →</a>{!compact&&<a className={styles.textButton} href={root+"/kitaplar/figan-ayin-22siydi"}>Figan Ay'ın 22'siydi →</a>}</div></article>}

