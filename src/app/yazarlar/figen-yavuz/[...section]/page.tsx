import {proseAlignment} from "../proseAlignment";
import type {Metadata} from "next";
import {notFound,redirect} from "next/navigation";
import BookExperience from "../BookExperience";
import EditorialFrame from "../EditorialFrame";
import {assets,root,getFigenWorld,contentRows,journal,pieces,safeLink} from "../worldData";
import type {AuthorBook} from "../../../_data/authors";
import GalleryView from "../GalleryView";
import SymbolBookMockup from "../SymbolBookMockup";
import FeaturedBookPanel from "../FeaturedBookPanel";
import EditorialJournal from "../EditorialJournal";
import {artworkEntries,journalEntries} from "../editorialData";
import h from "../page.module.css";
import NewsletterForm from "../NewsletterForm";
import {formatDuration} from "../formatDuration";
import {BookCatalog,ArtLinks,PoetryExcerpt} from "../AuthorEditorial";
import BiographyPage from "../BiographyPage";
import {publishedBooks,artCategories} from "../authorContent";
import {authorCanonical,publisherHome} from "../authorSeo";
import e from "../editorial.module.css";
import s from "../library.module.css";

export const dynamic="force-dynamic";
const sections:Record<string,[string,string]>={"kitaplar":["Kitaplarım","Figen Yavuz’un eserlerini ve yayın biçimlerini keşfedin."],"hakkinda":["Hakkımda","Figen Yavuz’un 1993’ten bugüne yazarlık yolculuğu, eğitimleri ve sanatsal yaklaşımı."],"siirler":["Şiirlerim","Figen Yavuz’un şiir dünyasından seçili eserler."],"by-fi-collection":["By Fi Collection","SYMBOL · Görünmeyenin Görsel Dili."],"galeri":["Galeri","Figen Yavuz’un özgün resim, mandala, sembol ve sanat çalışmaları."],"yazilar":["Yazarın Defteri","Yazılar, seçkiler ve koleksiyon hikâyeleri."],"etkinlikler":["Etkinlikler","İmza günleri, söyleşiler ve buluşmalar."],"basin":["Basın","Röportajlar, yayınlar ve basın iletişimi."],"bulten":["Bülten","Yeni yazı ve eserlerden haberdar olun."]};
type Props={params:Promise<{section:string[]}>};
function Head({title,description}:{title:string;description?:string}){return <div className={e.headline}><h1>{title}</h1>{description&&<p>{description}</p>}</div>}
function FeaturedPanel({book,detailPage=false}:{book:AuthorBook;detailPage?:boolean}){
 return <div className={h.world+" "+h.embeddedWorld}><div className={h.content+" "+h.embeddedContent}><FeaturedBookPanel book={book} detailPage={detailPage}/></div></div>
}
function Cover({book}:{book:AuthorBook}){return <div className={s.cover}>{book.cover?<img src={book.cover} alt={book.title} loading="lazy"/>:<div className={s.placeholder}>{book.title}</div>}</div>}
function Formats({book}:{book:AuthorBook}){return <div className={s.formats}>{book.audioUrl&&<a className={s.format} href={book.audioUrl}><span><strong>Şimdi Dinle</strong><small>22 Audio{book.audio?.duration?" · "+formatDuration(book.audio.duration):""}{book.audio?.narrator?" · Seslendiren: "+book.audio.narrator:""}</small></span><span aria-hidden="true">▶</span></a>}{book.readerUrl&&<a className={s.format+" "+s.gold} href={book.readerUrl}><span><strong>Şimdi Oku</strong><small>22 Reader{book.reader?.chapterCount?" · "+book.reader.chapterCount+" bölüm":""}</small></span><span aria-hidden="true">→</span></a>}{book.printUrl&&<a className={e.secondary} href={book.printUrl}>Basılı kitap hakkında bilgi al →</a>}{!book.readerUrl&&!book.audioUrl&&!book.printUrl&&<a className={e.secondary} href={root+"/iletisim?konu=basili&parca="+encodeURIComponent(book.title)}>Eser hakkında bilgi al →</a>}</div>}
function Card({title,summary,image,category,href,position}:{title:string;summary?:string;image?:string;category?:string;href?:string;position?:string}){return <article className={s.card}>{image&&<div className={s.cardVisual}><img src={image} alt={title} loading="lazy" style={position?{objectPosition:position,transform:position.startsWith("52")?"scale(1.95)":"scale(1.65)",transformOrigin:position}:undefined}/></div>}<div className={s.cardCopy}>{category&&<span className={s.kicker}>{category}</span>}<h2>{title}</h2>{summary&&<p>{summary}</p>}{href&&<div className={s.actions}><a className={e.secondary} href={href}>İncele →</a></div>}</div></article>}
function BookCard({book}:{book:AuthorBook}){return <article className={s.card}><a href={root+"/kitaplar/"+book.slug} aria-label={book.title}><Cover book={book}/></a><div className={s.cardCopy}>{(book.genre||book.year)&&<span className={s.kicker}>{[book.genre,book.year].filter(Boolean).join(" · ")}</span>}<h2>{book.title}</h2>{book.subtitle&&<p>{book.subtitle}</p>}<p>{[book.printUrl&&"Basılı",book.readerUrl&&"E-kitap",book.audioUrl&&"Sesli kitap"].filter(Boolean).join(" · ")}</p><a className={e.pill} href={root+"/kitaplar/"+book.slug}>Kitabı keşfet →</a></div></article>}
function SymbolGalleryPreview(){return <section className={s.symbolGallery}><div><h2 className={s.sectionTitle}>SYMBOL · By Fi Collection</h2><p>Üç ciltlik koleksiyonun özgün kapak tasarımları.</p><a className={e.pill} href={root+"/by-fi-collection/symbol"}>Koleksiyonu keşfet →</a></div><div className={s.symbolGalleryCovers}>{[1,2,3].map(n=><SymbolBookMockup key={n} volume={n}/>)}</div></section>}
function Empty({title,description,topic}:{title:string;description:string;topic:string}){return <div className={s.notice}><h2 className={s.sectionTitle}>{title}</h2><p>{description}</p><a className={e.pill} href={root+"/iletisim?konu="+topic}>İletişime geç →</a></div>}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const path=(await params).section;let info=sections[path[0]];
 if(!info)return {title:"Sayfa bulunamadı"};
 if(path[0]==="kitaplar"&&path[1]){const book=(await getFigenWorld()).books.find(b=>b.slug===path[1]);if(book)info=[book.title,book.description||book.subtitle||book.title]}
 if(path[0]==="siirler"&&path[1]){const poem=(await contentRows()).find(c=>c.kind==="poem"&&c.slug===path[1]);if(poem)info=[poem.title,poem.summary||poem.title]}
 if(path[0]==="galeri"&&path[1]){const category=artCategories.find(c=>c.slug===path[1]);if(category)info=[category.title,category.summary]}
 if(path[0]==="by-fi-collection"&&path[2]){const piece=pieces.find(p=>p.slug===path[2]);if(piece)info=[piece.title+" · PİNHAN",piece.summary]}
 return {title:{absolute:info[0]+" | Figen Yavuz"},description:info[1],alternates:{canonical:authorCanonical(root+"/"+path.join("/"))},openGraph:{title:info[0]+" | Figen Yavuz",description:info[1],images:[path[0]==="by-fi-collection"?(path[1]==="pinhan"?assets.pinhan:"/figen-yavuz/symbol-trio-transparent.png"):assets.portrait]},twitter:{card:"summary_large_image",title:info[0]+" | Figen Yavuz",description:info[1],images:[path[0]==="by-fi-collection"?(path[1]==="pinhan"?assets.pinhan:"/figen-yavuz/symbol-trio-transparent.png"):assets.portrait]},...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})}
}
export default async function Page({params}:Props){
 const path=(await params).section;const [section,slug,pieceSlug]=path;const info=sections[section];if(!info)notFound();
 if(section==="by-fi-collection"&&path.length===1)redirect(root+"/by-fi-collection/symbol");
 const author=await getFigenWorld();const content=await contentRows();
 const additional=content.filter(c=>c.kind==="collection"&&c.slug!=="pinhan");
 let body:React.ReactNode;
 if(section==="kitaplar"){
  if(path.length===1){const featured=author.books.find(b=>b.featured)||author.books[0];const others=author.books.filter(b=>b.slug!==featured?.slug&&!publishedBooks.some(p=>p.slug===b.slug));body=<><Head title={info[0]}/>{featured&&<BookExperience book={featured} authorName={author.name}/>}<BookCatalog books={author.books}/>{others.length>0&&<div className={s.block}><h2 className={s.sectionTitle}>Diğer eserler</h2><div className={s.bookGrid}>{others.map(b=><BookCard key={b.slug} book={b}/>)}</div></div>}</>}
  else if(path.length===2){const book=author.books.find(b=>b.slug===slug);if(!book)notFound();const facts=[["Yazar",author.name],["Yayınevi",book.publisher],["Yayın yılı",book.year],["Tür",book.genre],["Dil",book.language],["ISBN",book.isbn],["Sayfa sayısı",book.pages],["Okuma süresi",book.reader?.estimatedReadTime],["Sesli kitap",formatDuration(book.audio?.duration)]].filter(([,v])=>v);body=<>{book.featured?<FeaturedPanel book={book} detailPage/>:<div className={s.feature}>{book.cover?<Cover book={book}/>:<div className={s.cover}><div className={s.placeholder}><small>Yayımlanmış eser</small><p>{book.year}</p>{book.title}</div></div>}<div className={s.detail}><span className={s.kicker}>{book.genre||"Eser"}</span><h1>{book.title}</h1>{book.subtitle&&<p>{book.subtitle}</p>}<p>{author.name}</p><Formats book={book}/></div></div>}<div className={s.block}><h2 className={s.sectionTitle}>Eser hakkında</h2>{book.description&&<p className={s.prose} data-fy-align={proseAlignment(book.description)}>{book.description}</p>}<dl className={s.facts}>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{book.slug==="bir-sifacinin-kanadi"&&<a className={e.secondary} href={root+"/yazilar/arayisin-yolculugu"}>İlk bölümden seçkiyi oku →</a>}</div>{author.books.length>1&&<div className={s.block}><h2 className={s.sectionTitle}>Diğer eserler</h2><div className={s.bookGrid}>{author.books.filter(b=>b.slug!==slug).map(b=><BookCard key={b.slug} book={b}/>)}</div></div>}<div className={s.more}><a className={e.secondary} href={root+"/kitaplar"}>← Bütün kitaplar</a></div></>}
  else notFound();
 }else if(section==="by-fi-collection"){
  if(path.length===1||slug==="pinhan"&&path.length===2){body=<><Head title={slug==="pinhan"?"PİNHAN":"By Fi Collection"} description="Sembol, sanat ve sözün bir araya geldiği dünya."/><div className={s.more}><a className={e.secondary} href={root+"/by-fi-collection/symbol"}>SYMBOL koleksiyonuna dön →</a></div><div className={s.collectionHero}><img src={assets.pinhan} alt="PİNHAN koleksiyonu: çerçeveli sembol, kolye ve açık kitapçık"/><div><span className={s.collectionMark}>by fi<small>COLLECTION</small></span><h2 className={s.pinhanTitle}>PİNHAN</h2><p><em>Gizli, saklı, örtülü…</em></p><p>Sembolün anlamını sanata, takıya ve söze taşıyan bir koleksiyon. PİNHAN, insanın içinde taşıdığı manevi sırları ve ruhun mahremiyetini anlatır.</p><blockquote>“Her sır görünmek için değil, bazı hakikatler gönülde pinhan kalmak için vardır.”</blockquote><a className={e.secondary} href={root+"/iletisim?konu=pinhan"}>Koleksiyon hakkında bilgi al →</a></div></div><div className={s.block}><h2 className={s.sectionTitle}>PİNHAN koleksiyon parçaları</h2><div className={s.grid}>{pieces.map(p=><Card key={p.slug} {...p} href={root+"/by-fi-collection/pinhan/"+p.slug}/>)}</div></div><div className={s.more}><a className={e.secondary} href={root+"/yazilar/pinhan"}>Sembolün hikâyesini oku →</a></div>{additional.length>0&&<div className={s.block}><h2 className={s.sectionTitle}>Diğer koleksiyonlar</h2><div className={s.grid}>{additional.map(c=><Card key={c.slug} {...c} image={safeLink(c.image)} href={root+"/by-fi-collection/"+c.slug}/>)}</div></div>}</>}
  else if(slug==="pinhan"&&path.length===3){const p=pieces.find(x=>x.slug===pieceSlug);if(!p)notFound();body=<><div className={s.feature}><div className={s.cardVisual} style={{borderRadius:15,aspectRatio:1}}><img src={assets.pinhan} alt="PİNHAN koleksiyonunun genel sunumu; tek ürün fotoğrafı değildir" style={{objectFit:"contain"}}/></div><div className={s.detail}><span className={s.kicker}>PİNHAN · {p.category}</span><h1>{p.title}</h1><p>{p.summary}</p><p>Malzeme, ölçü, fiyat ve temin bilgisi için koleksiyon ekibiyle iletişime geçin.</p><a className={e.pill} href={root+"/iletisim?konu=pinhan&parca="+encodeURIComponent(p.title)}>Bilgi al →</a></div></div><div className={s.block}><h2 className={s.sectionTitle}>Koleksiyonun diğer parçaları</h2><div className={s.grid}>{pieces.filter(x=>x.slug!==p.slug).map(x=><Card key={x.slug} {...x} href={root+"/by-fi-collection/pinhan/"+x.slug}/>)}</div></div></>}
  else if(path.length===2){const c=additional.find(x=>x.slug===slug);if(!c)notFound();body=<><Head title={c.title} description={c.summary}/>{safeLink(c.image)&&<div className={s.cardVisual}><img src={c.image} alt={c.title}/></div>}<p className={s.prose} data-fy-align={proseAlignment(c.body)}>{c.body}</p><div className={s.more}><a className={e.pill} href={root+"/iletisim?konu=pinhan&parca="+encodeURIComponent(c.title)}>Bilgi al →</a></div></>}
  else notFound();
 }else if(section==="galeri"){
 const category=slug?artCategories.find(c=>c.slug===slug):undefined;
 if(path.length>2||slug&&!category)notFound();
 const managed=artworkEntries(content);
 if(category){const items=managed.filter(c=>[category.category,category.title,category.slug].some(value=>value.toLocaleLowerCase("tr")===c.category.toLocaleLowerCase("tr")));body=<><Head title={category.title} description={category.summary}/>{category.slug==="semboller"&&<SymbolGalleryPreview/>}{items.length?<GalleryView items={items}/>:<div className={s.notice}><p>Bu kategorideki eserler yayıma hazırlandıkça burada yer alacaktır.</p></div>}<div className={s.more}><a className={e.secondary} href={root+"/galeri"}>← Tüm sanat çalışmaları</a></div></>;}
 else {body=<><Head title="Sanatsal Çalışmalarım" description="Resim, mandala, sembol ve diğer yaratıcı projeler."/><ArtLinks artworks={managed}/><SymbolGalleryPreview/>{managed.length>0?<div className={s.block}><GalleryView items={managed}/></div>:<div className={s.notice}><p>Resim ve mandala eserleri yayımlandıkça burada sergilenecek.</p></div>}<div className={e.relatedLinks}><a href={root+"/kitaplar"}>Kitaplarım →</a><a href={root+"/by-fi-collection/symbol"}>By Fi Collection · SYMBOL →</a></div></>;}

 }else if(section==="siirler"){
 if(path.length>2)notFound();
 const poems=content.filter(c=>c.kind==="poem");
 if(slug){const poem=poems.find(c=>c.slug===slug);if(!poem)notFound();body=<><Head title={poem.title} description={poem.summary}/><div className={e.editorialBody}><p style={{whiteSpace:"pre-wrap"}}>{poem.body}</p>{poem.date&&<p>{poem.date}</p>}<a className={e.secondary} href={root+"/siirler"}>← Seçili şiirler</a></div></>;}
 else body=<><Head title="Şiirlerim" description="İlk dönem şiirlerimde yalnızlık, özlem, sevda, aşk, insan ilişkileri ve hayata dair sorgulamalar ön plandaydı."/><PoetryExcerpt/>{poems.length>0&&<div className={s.grid}>{poems.map(c=><Card key={c.slug} title={c.title} summary={c.summary} href={root+"/siirler/"+c.slug}/>)}</div>}</>;
 }else if(path.length!==1)notFound();
 else if(section==="hakkinda"){const bio=content.find(c=>c.kind==="bio");return <BiographyPage author={author} managed={bio} gallery={content.filter(c=>c.kind==="gallery")} publisherHref={publisherHome}/>;}
 else if(section==="yazilar"){body=<><Head title={info[0]} description={info[1]}/><EditorialJournal entries={journalEntries(content)} full/><div className={s.more}><a className={e.pill} href={root+"/bulten"}>Yeni yazılardan haberdar ol →</a></div></>}

 else if(section==="bulten"){body=<><Head title="Figen Yavuz’dan Mektuplar" description="Yeni yazılar, eserler ve sanata dair duyurular."/><div className={s.feature}><div className={s.detail}><h2>Yazarın dünyasına yakın olun</h2><img src={assets.books} alt="Edebiyatın atmosferi" style={{width:"100%",borderRadius:12}}/></div><NewsletterForm/></div></>}
 else {const kind=section==="etkinlikler"?"event":"press";const rows=content.filter(c=>c.kind===kind);body=<><Head title={info[0]} description={info[1]}/>{rows.length?<div className={s.grid}>{rows.map(c=><Card key={c.slug} title={c.title} summary={[c.summary,c.body].filter(Boolean).join("\n")} category={[c.date,c.category].filter(Boolean).join(" · ")} image={safeLink(c.image)} href={safeLink(c.link)}/>)}</div>:<Empty title={section==="etkinlikler"?"Yeni buluşmalar":"Basın ve röportaj"} description={section==="etkinlikler"?"Kesinleşen etkinlikler bu sayfada duyurulacak.":"Yayımlanan röportajlar ve basın içerikleri burada paylaşılacak."} topic={section==="etkinlikler"?"etkinlik":"basin"}/>}</>}
 return <EditorialFrame section={info[0]}>{body}</EditorialFrame>
}


