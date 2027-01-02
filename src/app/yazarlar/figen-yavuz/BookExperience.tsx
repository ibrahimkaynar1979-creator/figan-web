import type {AuthorBook} from "../../_data/authors";
import Icon from "./FigenIcon";
import {formatDuration} from "./formatDuration";
import s from "./bookExperience.module.css";
const root="/yazarlar/figen-yavuz";
const framed=(url:string)=>url+(url.includes("?")?"&":"?")+"vitrin=1";

export default function BookExperience({book,authorName}:{book:AuthorBook;authorName:string}){
 const audio=book.audioUrl,reader=book.readerUrl;
 const compact=book.slug==="bir-sifacinin-kanadi";
 return <section className={s.experience} aria-label="Kitap, sesli dinleme ve dijital okuma">
  <div className={s.presentation}>
    {book.cover&&<div className={s.cover}><img src={book.cover} alt={book.title+" kitap kapağı"} fetchPriority="high"/></div>}
    <div className={s.identity}>
      <span className={s.edition}>{[book.year,book.genre].filter(Boolean).join(" · ")}</span>
      <h2>{book.title}</h2>
      {book.subtitle&&<p data-fy-align="display" className={s.subtitle}>{book.subtitle}</p>}
      <p data-fy-align="display" className={s.author}>{authorName}</p>
    </div>
    <dl className={s.heroFacts}>
      {book.publisher&&<div><dt>Yayınevi</dt><dd>{book.publisher}</dd></div>}
      {book.audio&&<div><dt>Sesli kitap süresi</dt><dd>{formatDuration(book.audio.duration)}</dd></div>}
      {book.reader&&<div><dt>Okuma süresi</dt><dd>{book.reader.estimatedReadTime}</dd></div>}
    </dl>
  </div>
  <div className={s.formats}>
   <article className={s.format}>
    <header className={s.mediaHead}><span className={s.formatIcon}><Icon name="book" size={23}/></span><div><h3>Kitap</h3><small>Basılı yayın</small></div></header>
    <div className={s.copy}>
     {book.description&&<p>{book.description}</p>}
     <dl className={s.facts}>
      {book.publisher&&<div><dt>Yayınevi</dt><dd>{book.publisher}</dd></div>}
      {book.year&&<div><dt>Yayın yılı</dt><dd>{book.year}</dd></div>}
      {book.genre&&<div><dt>Tür</dt><dd>{book.genre}</dd></div>}
      {book.language&&<div><dt>Dil</dt><dd>{book.language}</dd></div>}
     </dl>
     <a className={s.action+" "+s.details} href={root+"/kitaplar/"+book.slug}><span>Kitap detayını incele</span><Icon name="arrow"/></a>
    </div>
    <div className={s.actionRow}>{book.printUrl&&<a className={s.action+" "+s.gold} href={book.printUrl} target="_blank" rel="noreferrer"><Icon name="book"/><span>Basılı kitap hakkında bilgi</span><Icon name="arrow"/></a>}</div>
   </article>
   {audio&&<article className={s.format}>
    <header className={s.mediaHead}><span className={s.formatIcon}><Icon name="headphones" size={23}/></span><div><h3>22 Audio</h3><small>{book.audio?.chapters?book.audio.chapters+" bölüm · ":""}{formatDuration(book.audio?.duration)}</small></div></header>
    <iframe className={compact?s.embed:s.embedFull} src={compact?framed(audio):audio} title={book.title+" — 22 Audio sesli kitap oynatıcısı"} loading="lazy" allow="fullscreen"/>
    <div className={s.actionRow}><a className={s.action+" "+s.green} href={audio}><Icon name="headphones"/><span>Tam ekranda dinle</span><Icon name="arrow"/></a></div>
   </article>}
   {reader&&<article className={s.format}>
    <header className={s.mediaHead}><span className={s.formatIcon}><Icon name="reader" size={23}/></span><div><h3>22 Reader</h3><small>{book.reader?.chapterCount?book.reader.chapterCount+" bölüm · ":""}{book.reader?.format||"Dijital kitap"}</small></div></header>
    <iframe className={compact?s.embed:s.embedFull} src={compact?framed(reader):reader} title={book.title+" — 22 Reader dijital kitap okuyucusu"} loading="lazy" allow="fullscreen"/>
    <div className={s.actionRow}><a className={s.action+" "+s.gold} href={reader}><Icon name="reader"/><span>Tam ekranda oku</span><Icon name="arrow"/></a></div>
   </article>}
  </div>
 </section>
}
