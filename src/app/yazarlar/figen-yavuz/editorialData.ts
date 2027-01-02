import {biographyChapters,artCategories} from "./authorContent";
import {safeLink,journal,type Content} from "./worldData";
export type JournalEntry={slug:string;title:string;category:string;summary:string;image?:string;date?:string;readMinutes?:number;excerpt?:string};
export type Artwork={title:string;image:string;category:string;description?:string;slug:string};
export function journalEntries(content:Content[]):JournalEntry[]{
 const managed=content.filter(c=>c.kind==="article"&&c.published&&c.slug&&c.title&&!/^pinhan(?:-|$)/i.test(c.slug)).map(c=>({slug:c.slug,title:c.title,category:c.category||"Yazı",summary:c.summary||"",image:safeLink(c.image),date:c.date||undefined,readMinutes:c.body?.trim()?Math.max(1,Math.ceil(c.body.trim().split(/\s+/).length/200)):undefined}));
 const art=biographyChapters.find(c=>c.id==="sanat");
 const defaults:JournalEntry[]=journal.filter(j=>!/^pinhan(?:-|$)/i.test(j.slug)).map(j=>j.slug==="sanat-ve-icsel-yolculuk"?{...j,image:undefined,excerpt:art?.paragraphs[0]}:j.slug==="arayisin-yolculugu"?{...j,title:"Bir Şifacının Kanadı’ndan seçki",summary:"Arayışın Yolculuğu · Kitabın ilk bölümünden",image:"/bir_sifaci_png.png"}:{...j,image:j.slug==="yazmak-ve-yayimlamak"?"/22_yayinevi_logo_1.png":undefined});
 const managedSlugs=new Set(managed.map(x=>x.slug));
 return [...managed,...defaults.filter(j=>!managedSlugs.has(j.slug))];
}
export function artworkEntries(content:Content[]):Artwork[]{
 return content.filter(c=>c.kind==="gallery"&&c.published&&safeLink(c.image)&&c.title).map(c=>{
  const cat=artCategories.find(a=>[a.category,a.title,a.slug].some(v=>v.toLocaleLowerCase("tr")===c.category?.trim().toLocaleLowerCase("tr")));
  return {title:c.title,image:safeLink(c.image)!,category:cat?.category||c.category||"Sanat",description:c.summary||undefined,slug:c.slug};
 });
}
