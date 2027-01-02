import {getAuthor, type AuthorBook} from "../../_data/authors";
import {getPanelRepository} from "../../panel/_server/repository";
import {getAudiobookCatalog} from "@/lib/audiobookCurrent";
import {authorIntro,publishedBooks} from "./authorContent";
import {neon} from "@neondatabase/serverless";
export const root="/yazarlar/figen-yavuz";
export const assets={portrait:"/figen-yavuz/portrait-izmir-foca-sketch.webp",profile:"/figen-yavuz/portrait-profile-transparent.png",mono:"/figen-yavuz/portrait-front.webp",books:"/figen-yavuz/book-world.webp",pinhan:"/figen-yavuz/pinhan-collection.webp"};
export function safeLink(value:unknown): string|undefined {
 if(typeof value!=="string")return undefined;
 const v=value.trim();
 if(/^\/(?!\/)[^\\\s]*$/.test(v)||/^https:\/\/[^\s]+$/i.test(v))return v;
}
const str=(v:unknown)=>typeof v==="string"?v.trim():"";
function duration(n:number){const sec=Math.floor(n);return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(x=>String(x).padStart(2,"0")).join(":")}
export async function getFigenWorld(){
 const author=getAuthor("figen-yavuz")!;
 const books:AuthorBook[]=[...author.books,...publishedBooks.filter(b=>!author.books.some(a=>a.slug===b.slug)).map(({genreEn,...b})=>({...b,subtitle:"",cover:"",language:"Türkçe"}))];
 try{
  const records=await getPanelRepository().listBooks();
  const published=records.filter(b=>b.authorSlug==="figen-yavuz"&&b.status==="Yayında"&&/^[a-z0-9-]+$/.test(b.slug));
  const audio=published.some(b=>b.slug!=="bir-sifacinin-kanadi")?await getAudiobookCatalog().catch(()=>[]):[];
  for(const row of published){
   const existing=books.find(b=>b.slug===row.slug);
   const m=row.metadata??{};
   if(existing){
    // Retain the approved hero/title/cover while accepting editorial metadata.
    const overrides:Partial<AuthorBook>={};
    for(const key of ["description","descriptionEn","publisher","year","genre","isbn","pages"] as const)if(str(m[key]))overrides[key]=str(m[key]);
    if(row.slug==="arayisin-yolculugu")overrides.year="2027";
    books[books.findIndex(b=>b.slug===row.slug)]={...existing,...overrides,printUrl:safeLink(m.printUrl)||existing.printUrl,...(!existing.featured?{cover:safeLink(row.coverUrl)||existing.cover}: {})};
    continue;
   }
   const a=audio.find(b=>b.slug===row.slug);
   const b:AuthorBook={slug:row.slug,title:row.title,subtitle:row.subtitle??"",cover:safeLink(row.coverUrl)??"",year:str(m.year),genre:str(m.genre),description:str(m.description),descriptionEn:str(m.descriptionEn),publisher:str(m.publisher),language:row.language,isbn:str(m.isbn),pages:str(m.pages),
   printUrl:safeLink(m.printUrl),readerUrl:row.epubUrl?"/oku/"+row.slug:undefined,audioUrl:a?"/dinle/"+row.slug:undefined,
   ...(row.epubUrl?{reader:{chapterCount:row.chapterCount,estimatedReadTime:str(m.estimatedReadTime),format:row.format||"EPUB"}}:{}),
   ...(a?{audio:{narrator:a.voice??"",duration:a.duration?duration(a.duration):"",chapters:a.chapters?.length??0}}:{})};
   books.push(b);
  }
 }catch{ /* The known published title remains available if the catalog is offline. */ }
 return {...author,bio:authorIntro[0],books};
}

export type ContentKind="article"|"gallery"|"event"|"press"|"collection"|"bio"|"poem";
export type Content={kind:ContentKind;slug:string;title:string;summary:string;body:string;image:string;link:string;date:string;category:string;published:boolean};
export const kinds:ContentKind[]=["article","gallery","event","press","collection","bio","poem"];
export async function contentRows(published=true):Promise<Content[]> {
 if(!process.env.DATABASE_URL)return [];
 try{
  const sql=neon(process.env.DATABASE_URL);
  const rows=published?await sql`SELECT data FROM figen_content_v1 WHERE published=true ORDER BY updated_at DESC`:await sql`SELECT data FROM figen_content_v1 ORDER BY updated_at DESC`;
  return rows.map(r=>r.data as Content).filter(r=>r&&kinds.includes(r.kind)&&/^[a-z0-9-]+$/.test(r.slug));
 }catch{return []}
}
export const journal=[
 {slug:"sanat-ve-icsel-yolculuk",title:"Sanat ve içsel yolculuk",category:"Sanatsal ve düşünsel yaklaşım",summary:"Figen Yavuz’un kendi anlatımından sanata ve yaratım sürecine dair bir seçki.",image:assets.profile},
 {slug:"arayisin-yolculugu",title:"Arayışın Yolculuğu",category:"Kitaptan seçki",summary:"Bir Şifacının Kanadı’nın ilk bölümünden bir seçki.",image:assets.books},
 {slug:"pinhan",title:"PİNHAN",category:"Koleksiyon dosyası",summary:"Gizli, saklı, örtülü… Sembolün sanata, takıya ve söze uzanan yorumu.",image:assets.pinhan},
 {slug:"yazmak-ve-yayimlamak",title:"Yazmak ve yayımlamak",category:"Yazarın dünyası",summary:"Figen Yavuz, 22 Yayınevi ve bir eserin okura ulaşmasının farklı yolları.",image:assets.profile}
];
export const pieces=[
 {slug:"cerceveli-sembol",title:"Çerçeveli Sembol",summary:"PİNHAN sembolünün duvarda veya yaşam alanında sergilenen sanatsal yorumu.",position:"15% center",category:"Sanat ve sembol"},
 {slug:"sembol-kolye",title:"Sembol Kolye",summary:"Sembolün anlamını her an yanınızda taşıyabileceğiniz takı yorumu.",position:"52% 78%",category:"Takı koleksiyonu"},
 {slug:"anlam-kitapcigi",title:"Anlam Kitapçığı",summary:"PİNHAN'ın anlamını ve düşünsel dünyasını sözle buluşturan kitapçık.",position:"83% center",category:"Sembolün anlamı"}
];

