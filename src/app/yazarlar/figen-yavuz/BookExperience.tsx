import type {AuthorBook} from "../../_data/authors";
import Icon from "./FigenIcon";
import {formatDuration} from "./formatDuration";
import s from "./bookExperience.module.css";
const root="/yazarlar/figen-yavuz";
const framed=(url:string)=>url+(url.includes("?")?"&":"?")+"vitrin=1";

export default function BookExperience({book,authorName}:{book:AuthorBook;authorName:string}){
 const audio=book.audioUrl,reader=book.readerUrl;
 const original=book.slug==="bir-sifacinin-kanadi";
 return <section className={s.experience} aria-label="Kitap, sesli dinleme ve dijital okuma">
  <article className={s.book}>
   <header className={s.mediaHead}><span className={s.icon}><Icon name="book" size={22}/></span><div><h2>Kitap</h2><small>Basılı yayın</small></div></header>
   <div className={s.bookBody}>
    <div className={s.publisherBar}><img src="/22_yayinevi_logo_1.png" alt="22 Yayınevi"/><span>{book.year}</span></div>
    <div className={s.bookContent}>
     <div className={s.coverStage}>{book.cover&&<img src={book.cover} alt={book.title+" kitap kapağı"} fetchPriority="high"/>}</div>
     <div className={s.identity}>
      <h3>{book.title}</h3>
      <span className={s.author}>{authorName}</span>
      {book.subtitle&&<p data-fy-align="display" className={s.subtitle}>{book.subtitle}</p>}
     </div>
     {book.description&&<p className={s.description}>{book.description}</p>}
     <dl className={s.facts}>
      {book.publisher&&<div><dt>Yayınevi</dt><dd>{book.publisher}</dd></div>}
      {book.year&&<div><dt>Yayın yılı</dt><dd>{book.year}</dd></div>}
      {book.genre&&<div><dt>Tür</dt><dd>{book.genre}</dd></div>}
      {book.language&&<div><dt>Dil</dt><dd>{book.language}</dd></div>}
      {book.reader&&<div><dt>Okuma süresi</dt><dd>{book.reader.estimatedReadTime}</dd></div>}
      {book.audio&&<div><dt>Sesli kitap süresi</dt><dd>{formatDuration(book.audio.duration)}</dd></div>}
     </dl>
     <a className={s.action+" "+s.detail} href={root+"/kitaplar/"+book.slug}><span>Kitap detayını incele</span><Icon name="arrow"/></a>
    </div>
   </div>
   {book.printUrl&&<footer className={s.actionRow}><a className={s.action+" "+s.gold} href={book.printUrl} target="_blank" rel="noreferrer"><Icon name="book"/><span>Basılı kitap hakkında bilgi</span><Icon name="arrow"/></a></footer>}
  </article>
  {audio&&<article className={s.media}>
   <header className={s.mediaHead}><span className={s.icon}><Icon name="headphones" size={22}/></span><div><h2>22 Audio</h2><small>{book.audio?.chapters?book.audio.chapters+" bölüm · ":""}{formatDuration(book.audio?.duration)}</small></div></header>
   <iframe className={s.embed} src={original?framed(audio):audio} title={book.title+" — 22 Audio sesli kitap oynatıcısı"} loading="lazy" allow="fullscreen"/>
   <footer className={s.actionRow}><a className={s.action+" "+s.green} href={audio}><Icon name="headphones"/><span>Tam ekranda dinle</span><Icon name="arrow"/></a></footer>
  </article>}
  {reader&&<article className={s.media}>
   <header className={s.mediaHead+" "+s.readerHead}><span className={s.icon}><Icon name="reader" size={22}/></span><div><h2>22 Reader</h2><small>{book.reader?.chapterCount?book.reader.chapterCount+" bölüm · ":""}{book.reader?.format||"Dijital kitap"}</small></div></header>
   <iframe className={s.embed} src={original?framed(reader):reader} title={book.title+" — 22 Reader dijital kitap okuyucusu"} loading="lazy" allow="fullscreen"/>
   <footer className={s.actionRow}><a className={s.action+" "+s.gold} href={reader}><Icon name="reader"/><span>Tam ekranda oku</span><Icon name="arrow"/></a></footer>
  </article>}
 </section>
}
