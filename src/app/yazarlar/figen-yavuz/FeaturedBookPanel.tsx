import type {AuthorBook} from "../../_data/authors";
import styles from "./page.module.css";
import Icon from "./FigenIcon";
import {formatDuration} from "./formatDuration";
const root="/yazarlar/figen-yavuz";
export default function FeaturedBookPanel({book:b,authorName="Figen Yavuz",en=false,detailPage=false}:{book:AuthorBook;authorName?:string;en?:boolean;detailPage?:boolean}) {
 const tr=(turkish:string,english:string)=>en?english:turkish;
 const Title=detailPage?"h1":"h3";
 return <article className={styles.featureBook}>
            <div className={styles.bookShowcase}>
              <div className={styles.coverStage}>{b.cover&&<img src={b.cover} alt={b.title} loading="lazy"/>}</div>
              <div className={styles.bookDetail}><span className={styles.bookEdition}>{[b.year,b.slug==="bir-sifacinin-kanadi"?tr("İÇSEL YOLCULUK","INNER JOURNEY"):b.genre].filter(Boolean).join(" · ")}</span><Title>{b.title}</Title><p data-fy-align="display" className={styles.subtitle}>{b.slug==="bir-sifacinin-kanadi"?tr(b.subtitle,"The journey of returning to oneself"):b.subtitle}</p><p data-fy-align="display" className={styles.bookByline}>{authorName}</p></div>
            </div>
            <div className={styles.bookAccess}>
              <p>{en?b.descriptionEn||b.description:b.description}</p>
              <dl className={styles.bookFacts}>
                {b.publisher&&<div><dt>{tr("Yayınevi","Publisher")}</dt><dd>{b.publisher}</dd></div>}
                {b.year && <div><dt>{tr("Yayın yılı","Year")}</dt><dd>{b.year}</dd></div>}
                {b.reader && <div><dt>{tr("Okuma süresi","Reading time")}</dt><dd>{en && b.slug==="bir-sifacinin-kanadi" ? "~ 1 hr 16 min" : b.reader.estimatedReadTime}</dd></div>}
                {b.audio && <div><dt>{tr("Sesli kitap süresi","Audio duration")}</dt><dd>{formatDuration(b.audio.duration,en)}</dd></div>}
              </dl>
              <div className={styles.bookFormats}>
                {b.audioUrl && <a className={`${styles.formatCard} ${styles.signatureGreen}`} href={b.audioUrl}><span className={styles.formatIcon}><Icon name="headphones" size={22}/></span><span><strong>{tr("Şimdi dinle","Listen now")}</strong><small>{b.audio ? `22 Audio · ${formatDuration(b.audio.duration,en)}${b.audio.chapters ? " · "+b.audio.chapters+" "+tr("bölüm","chapters") : ""}`:"22 Audio"}</small></span><span className={styles.formatArrow}><Icon name="play" size={18}/></span></a>}
                {b.readerUrl && <a className={`${styles.formatCard} ${styles.formatReader} ${styles.signatureGold}`} href={b.readerUrl}><span className={styles.formatIcon}><Icon name="reader" size={22}/></span><span><strong>{tr("Şimdi oku","Read now")}</strong><small>{b.reader ? `22 Reader · ${b.reader.chapterCount} ${tr("bölüm","chapters")} · ${b.reader.format}`:"22 Reader"}</small></span><span className={styles.formatArrow}><Icon name="arrow" size={18}/></span></a>}
                {b.printUrl && <a className={`${styles.formatCard} ${styles.printFormat}`} href={b.printUrl} target="_blank" rel="noreferrer"><span className={styles.formatIcon}><Icon name="book" size={23}/></span><span><strong>{tr("Basılı kitap hakkında bilgi","Printed book information")}</strong><small>{tr("WhatsApp ile iletişim","Contact via WhatsApp")}</small></span><span className={styles.formatArrow}><Icon name="arrow" size={18}/></span></a>}
              </div>
              {!detailPage&&<a className={styles.detailTextLink} href={root+"/kitaplar/"+b.slug}>{tr("Kitap detayını incele","Explore the book (Turkish)")} <Icon name="arrow" size={17}/></a>}
            </div>
          </article>;
}
