import type {JournalEntry} from "./editorialData";
import Icon from "./FigenIcon";
import styles from "./journal.module.css";

const root="/yazarlar/figen-yavuz";
export default function EditorialJournal({entries,english=false,full=false}:{entries:JournalEntry[];english?:boolean;full?:boolean}){
 const t=(tr:string,en:string)=>english?en:tr;
 const [featured,...rest]=entries;
 if(!featured)return null;
 const meta=(item:JournalEntry)=>[item.category,item.date,item.readMinutes?t(item.readMinutes+" dk okuma",item.readMinutes+" min read"):""].filter(Boolean).join(" · ");
 return <div className={styles.journal}>
  <div className={styles.spread}>
   <article className={styles.featured}>
    {featured.image&&<a href={root+"/yazilar/"+featured.slug} className={styles.featureImage} aria-label={featured.title}><img src={featured.image} alt={featured.title} loading="lazy"/></a>}
    <div className={styles.featureCopy}>
     <span className={styles.eyebrow}>{t("Öne çıkan yazı","Featured writing")} · {meta(featured)}</span>
     <h2>{featured.title}</h2>
     {featured.summary&&<p className={styles.summary}>{featured.summary}</p>}
     {featured.excerpt&&<blockquote>{featured.excerpt}</blockquote>}
     <a className={styles.read} href={root+"/yazilar/"+featured.slug}>{t("Yazıyı oku","Read the article (TR)")} <Icon name="arrow" size={18}/></a>
    </div>
   </article>
   <div className={styles.index}>
    <h2>{t("Defterden Sayfalar","Pages from the journal")}</h2>
    <div className={styles.entries}>
    {(full?rest:rest.slice(0,4)).map(item=><article key={item.slug} className={styles.entry}>
     <a href={root+"/yazilar/"+item.slug}>
      <span className={styles.thumb} data-kind={item.slug==="arayisin-yolculugu"?"book":item.slug==="yazmak-ve-yayimlamak"?"publisher":"writing"}>
       {item.image?<img src={item.image} alt="" loading="lazy"/>:<Icon name="pen" size={27}/>}
      </span>
      <div className={styles.entryCopy}><span className={styles.eyebrow}>{meta(item)}</span><h3>{item.title}</h3>{item.summary&&<p>{item.summary}</p>}</div>
      <Icon name="arrow" size={19}/>
     </a>
    </article>)}
    <article className={styles.entry+" "+styles.poetryEntry}><a href={root+"/siirler"}><span className={styles.thumb} data-kind="poetry"><Icon name="pen" size={29}/></span><div className={styles.entryCopy}><span className={styles.eyebrow}>{t("Şiir","Poetry")}</span><h3>{t("Şiirler ve şiirsel metinler","Poetry and lyrical writing")}</h3></div><Icon name="arrow" size={19}/></a></article>
    </div>
   </div>
  </div>
  {!full&&<div className={styles.more}><a href={root+"/yazilar"}>{t("Tüm yazıları keşfet","Explore all writing (TR)")} <Icon name="arrow" size={18}/></a></div>}
 </div>
}
