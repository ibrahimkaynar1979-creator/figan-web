import type {AuthorBook} from "../../_data/authors";
import Icon from "./FigenIcon";
import {formatDuration} from "./formatDuration";
import s from "./bookExperience.module.css";
const root="/yazarlar/figen-yavuz";

export default function BookExperience({book,authorName}:{book:AuthorBook;authorName:string}){
 const audio=book.audioUrl,reader=book.readerUrl;
 return <section className={s.experience} aria-label="Kitap, sesli dinleme ve dijital okuma">
  <article className={s.book}>
   <div className={s.bookHead}><Icon name="book" size={23}/><h2>Kitap</h2></div>
   <div className={s.presentation}>
    {book.cover&&<img src={book.cover} alt={book.title+" kitap kapağı"} fetchPriority="high"/>}
    <span>{[book.year,book.genre].filter(Boolean).join(" · ")}</span>
    <h3>{book.title}</h3>{book.subtitle&&<p data-fy-align="display" className={s.subtitle}>{book.subtitle}</p>}
    <small>{authorName}</small>
   </div>
   <div className={s.copy}>
    {book.description&&<p>{book.description}</p>}
    <dl className={s.facts}>
     {book.publisher&&<div><dt>Yayınevi</dt><dd>{book.publisher}</dd></div>}
     {book.year&&<div><dt>Yayın yılı</dt><dd>{book.year}</dd></div>}
     {book.reader&&<div><dt>Okuma süresi</dt><dd>{book.reader.estimatedReadTime}</dd></div>}
     {book.audio&&<div><dt>Sesli kitap süresi</dt><dd>{formatDuration(book.audio.duration)}</dd></div>}
    </dl>
    {book.printUrl&&<a className={s.action+" "+s.gold} href={book.printUrl} target="_blank" rel="noreferrer"><Icon name="book"/><span>Basılı kitap hakkında bilgi</span><Icon name="arrow"/></a>}
    <a className={s.action} href={root+"/kitaplar/"+book.slug}><span>Kitap detayını incele</span><Icon name="arrow"/></a>
   </div>
  </article>
  {audio&&<article className={s.media}>
   <div className={s.mediaHead}><Icon name="headphones" size={23}/><div><h2>22 Audio</h2><small>{book.audio?.chapters ? book.audio.chapters+" bölüm · " : ""}{formatDuration(book.audio?.duration)}</small></div></div>
   <iframe className={s.embed} src={audio} title={book.title+" — 22 Audio sesli kitap oynatıcısı"} loading="lazy" allow="fullscreen"/>
   <a className={s.action+" "+s.green} href={audio}><Icon name="headphones"/><span>Tam ekranda dinle</span><Icon name="arrow"/></a>
  </article>}
  {reader&&<article className={s.media}>
   <div className={s.mediaHead+" "+s.readerHead}><Icon name="reader" size={23}/><div><h2>22 Reader</h2><small>{book.reader?.chapterCount?book.reader.chapterCount+" bölüm · ":""}{book.reader?.format||"Dijital kitap"}</small></div></div>
   <iframe className={s.embed} src={reader} title={book.title+" — 22 Reader dijital kitap okuyucusu"} loading="lazy" allow="fullscreen"/>
   <a className={s.action+" "+s.gold} href={reader}><Icon name="reader"/><span>Tam ekranda oku</span><Icon name="arrow"/></a>
  </article>}
 </section>
}
