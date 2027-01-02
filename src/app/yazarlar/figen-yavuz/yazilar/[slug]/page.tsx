import {proseAlignment} from "../../proseAlignment";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {bskEpubSections} from "../../../../_data/bskEpub/sections";
import EditorialFrame from "../../EditorialFrame";
import styles from "../../editorial.module.css";
import {contentRows,safeLink} from "../../worldData";
import ArticleTools from "../../ArticleTools";
import {authorCanonical,publisherHome} from "../../authorSeo";
import {biographyChapters} from "../../authorContent";
export const dynamic="force-dynamic";

const root="/yazarlar/figen-yavuz";
const items={
 "arayisin-yolculugu":{title:"Bir Şifacının Kanadı’ndan seçki",label:"Kitaptan seçki",description:"Bir Şifacının Kanadı · 1. bölüm: Arayışın Yolculuğu.",image:"/figen-yavuz/book-world.webp",alt:"Açık kitap ve edebiyat dünyası"},
 "pinhan":{title:"PİNHAN",label:"Koleksiyon dosyası",description:"Gizli, saklı, örtülü… Sembolün sanata, takıya ve söze uzanan yorumu.",image:"/figen-yavuz/pinhan-collection.webp",alt:"PİNHAN koleksiyonu, çerçeveli sembol, kolye ve kitapçık"},
 "sanat-ve-icsel-yolculuk":{title:"Sanat ve içsel yolculuk",label:"Sanatsal ve düşünsel yaklaşım",description:"Figen Yavuz’un kendi anlatımından sanata ve yaratım sürecine dair bir seçki.",image:"/figen-yavuz/portrait-profile-transparent.png",alt:"Figen Yavuz’un sanatsal profil portresi"},
 "yazmak-ve-yayimlamak":{title:"Yazmak ve yayımlamak",label:"Yazarın dünyası",description:"Figen Yavuz, 22 Yayınevi ve bir eserin okura ulaşmasının farklı yolları.",image:"/figen-yavuz/portrait-profile-transparent.png",alt:"Figen Yavuz’un sanatsal profil portresi"}
};
type Slug=keyof typeof items;
export function generateStaticParams(){return Object.keys(items).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const item=items[slug as Slug];const c=(await contentRows()).find(c=>c.kind==="article"&&c.slug===slug);if(c||!item){return c?{title:c.title+" | Figen Yavuz",description:c.summary,alternates:{canonical:authorCanonical(root+"/yazilar/"+slug)},...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})}:{title:"Sayfa bulunamadı"};}
 return {title:{absolute:item.title+" | Figen Yavuz"},description:item.description,alternates:{canonical:authorCanonical(root+"/yazilar/"+slug)},openGraph:{title:item.title+" | Figen Yavuz",description:item.description,images:[item.image]},...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const item=items[slug as Slug];const c=(await contentRows()).find(c=>c.kind==="article"&&c.slug===slug);if(c||!item){if(!c)notFound();return <EditorialFrame section="Yazarın Defteri"><article><div className={styles.headline}><span className={styles.eyebrow}>{c.category}</span><h1>{c.title}</h1><p>{c.summary}</p>{c.date&&<small>{c.date} · </small>}<small>{Math.max(1,Math.ceil((c.body||'').trim().split(/\s+/).length/200))} dk okuma</small></div>{safeLink(c.image)&&<div style={{maxWidth:780,margin:"auto"}}><img src={c.image} alt={c.title} style={{width:"100%",borderRadius:18}}/></div>}<div className={styles.editorialBody}>{(c.body||"").split(/\n\s*\n/).filter(Boolean).map((p,i)=><p key={i} data-fy-align={proseAlignment(p)} style={{whiteSpace:"pre-wrap"}}>{p}</p>)}<ArticleTools title={c.title}/><a className={styles.secondary} href={root+"/yazilar"}>← Tüm yazılar</a></div></article></EditorialFrame>}
 const excerpt=bskEpubSections.find(s=>s.title.toLocaleUpperCase("tr-TR").includes("ARAYIŞIN YOLCULUĞU"))?.paragraphs[0];
 const isBook=slug==="arayisin-yolculugu",isPinhan=slug==="pinhan",isArt=slug==="sanat-ve-icsel-yolculuk";
 const order=Object.keys(items).filter(key=>key!=="pinhan") as Slug[];const at=order.indexOf(slug as Slug);
 const related=(key:Slug|undefined)=>key?{title:items[key].title,href:root+"/yazilar/"+key}:undefined;
 return <EditorialFrame section="Yazarın Defteri"><article>
   <div className={styles.articleHeadline}>
   <span className={styles.eyebrow}>{item.label}</span><h1>{item.title}</h1><p>{item.description}</p>

   <div className={styles.buttonRow}>{isBook?<><a className={styles.secondary} href="/oku/bir-sifacinin-kanadi">Şimdi oku →</a><a className={styles.pill} href="/dinle/bir-sifacinin-kanadi">Şimdi dinle</a></>:isPinhan?<a className={styles.pill} href={root+"/by-fi-collection"}>Koleksiyonu keşfet →</a>:isArt?<a className={styles.pill} href={root+"/galeri"}>Sanatsal çalışmalarım →</a>:<a className={styles.pill} href={publisherHome}>22 Yayınevi →</a>}</div>
   </div>
   {isPinhan&&<figure className={styles.articleImage}><img src={item.image} alt={item.alt}/></figure>}
   <div className={styles.editorialBody}>{isBook?<><h2>Bir Şifacının Kanadı</h2><p>Figen Yavuz · İnsanın Kendine Dönüş Yolculuğu · 2026</p>{excerpt&&<p className={styles.excerpt} data-fy-align={proseAlignment(excerpt)}>{excerpt}</p>}<p>İlk bölümün devamını ve eserin 85 bölümlük tamamını 22 Reader üzerinden inceleyebilirsiniz. Sesli kitap seçeneği 22 Audio’da yer almaktadır.</p></>:isPinhan?<><h2>Sembolün hikâyesi</h2><p>PİNHAN, insanın içinde taşıdığı manevi sırları ve ruhun mahremiyetini anlatır. Koleksiyon aynı sembolü üç farklı ifade biçiminde sunar: çerçeveli sanat eseri, sembol kolye ve anlam kitapçığı.</p><h2>Sanat, takı ve söz</h2><p>Çerçeveli yorum sembolü yaşam alanına taşırken, kolye taşınabilir bir sanat nesnesi olarak tasarlanmıştır. Anlam kitapçığı sembolün düşünsel dünyasına eşlik eder.</p><a className={styles.secondary} href={root+"/iletisim?konu=pinhan"}>Koleksiyon hakkında bilgi al →</a></>:isArt?<><h2>Sanatsal ve düşünsel yaklaşımım</h2>{biographyChapters.find(c=>c.id==="sanat")?.paragraphs.slice(0,3).map((p,i)=><p data-fy-align={proseAlignment(p)} key={i}>{p}</p>)}<a className={styles.secondary} href={root+"/hakkinda#sanat"}>Yazının tamamı →</a></>:<><h2>Eserden okura</h2><p>Figen Yavuz, 22 Yayınevi'nin kurucu ortağı ve Bir Şifacının Kanadı'nın yazarıdır. Bu eser basılı kitap, e-kitap ve sesli kitap biçimleriyle sunulan yayıncılık dünyasının bir parçasıdır.</p><p>22 Reader, kitapların dijital olarak okunmasını; 22 Audio ise dinlenmesini sağlar. 22 Yayınevi'nin yayıncılık hizmetleri ve başvuru süreçleri yayınevinin kendi sitesinde yer alır.</p><div className={styles.buttonRow}><a className={styles.pill} href={publisherHome}>Yayınevini keşfet →</a><a className={styles.secondary} href={root+"/iletisim?konu=yayincilik"}>İletişim</a></div></>}
    <ArticleTools title={item.title} previous={at>=0?related(order[at-1]):undefined} next={at>=0?related(order[at+1]):undefined}/><div className={styles.buttonRow}><a className={styles.secondary} href={root+"/yazilar"}>← Yazarın Defteri'ne dön</a></div>
   </div>
 </article></EditorialFrame>
}


