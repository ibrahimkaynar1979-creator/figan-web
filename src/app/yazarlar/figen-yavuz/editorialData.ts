import {bskEpubSections} from "../../_data/bskEpub/sections";
import {biographyChapters,artCategories} from "./authorContent";
import {safeLink,journal,type Content} from "./worldData";
export type JournalEntry={slug:string;title:string;category:string;summary:string;image?:string;date?:string;readMinutes?:number;excerpt?:string};
export type Artwork={title:string;image:string;category:string;description?:string;date?:string;slug:string};
export function journalEntries(content:Content[]):JournalEntry[]{
 const managed=content.filter(c=>c.kind==="article"&&c.published&&c.slug&&c.title&&!/^pinhan(?:-|$)/i.test(c.slug)).map(c=>({slug:c.slug,title:c.title,category:c.category||"Yazı",summary:c.summary||"",image:safeLink(c.image),date:c.date||undefined,readMinutes:c.body?.trim()?Math.max(1,Math.ceil(c.body.trim().split(/\s+/).length/200)):undefined}));
 const art=biographyChapters.find(c=>c.id==="sanat");
 const readMinutes=(body:string)=>Math.max(1,Math.ceil(body.trim().split(/\s+/).length/200));
 const bookExcerpt=bskEpubSections.find(s=>s.title.toLocaleUpperCase("tr-TR").includes("ARAYIŞIN YOLCULUĞU"))?.paragraphs[0]||"";
 const defaults:JournalEntry[]=journal.filter(j=>!/^pinhan(?:-|$)/i.test(j.slug)).map(j=>j.slug==="sanat-ve-icsel-yolculuk"?{...j,image:undefined,excerpt:art?.paragraphs[0]?.split(" Yazmak,")[0],readMinutes:readMinutes(art?.paragraphs.slice(0,3).join(" ")||"")}:j.slug==="arayisin-yolculugu"?{...j,title:"Bir Şifacının Kanadı’ndan seçki",summary:"Bir Şifacının Kanadı · 1. bölüm: Arayışın Yolculuğu",image:"/bir_sifaci_png.png",readMinutes:readMinutes(bookExcerpt)}:{...j,image:j.slug==="yazmak-ve-yayimlamak"?"/22_yayinevi_logo_1.png":undefined,readMinutes:1});
 const managedSlugs=new Set(managed.map(x=>x.slug));
 return [...managed,...defaults.filter(j=>!managedSlugs.has(j.slug))];
}
export function artworkEntries(content:Content[]):Artwork[]{
 return content.filter(c=>c.kind==="gallery"&&c.published&&safeLink(c.image)&&c.title).map(c=>{
  const cat=artCategories.find(a=>[a.category,a.title,a.slug].some(v=>v.toLocaleLowerCase("tr")===c.category?.trim().toLocaleLowerCase("tr")));
  return {title:c.title,image:safeLink(c.image)!,category:cat?.category||c.category||"Sanat",description:c.summary||undefined,date:c.date||undefined,slug:c.slug};
 });
}
