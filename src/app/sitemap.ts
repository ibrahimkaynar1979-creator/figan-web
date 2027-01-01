import type { MetadataRoute } from "next";
import {headers} from "next/headers";
import {authorCanonical,personalOrigin,isPersonalHost} from "./yazarlar/figen-yavuz/authorSeo";
import {getFigenWorld,contentRows,root,journal,pieces} from "./yazarlar/figen-yavuz/worldData";
export const dynamic="force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.22yayinevi.com";
  const now = new Date();

  const author=await getFigenWorld();
  const content=await contentRows();
  const authorPaths=[...["en","kitaplar","hakkinda","galeri","galeri/resimler","galeri/mandala","galeri/semboller","galeri/yaratici-projeler","siirler","yazilar","by-fi-collection","by-fi-collection/symbol","by-fi-collection/pinhan","iletisim","bulten","etkinlikler","basin"].map(p=>root+"/"+p),...author.books.map(b=>root+"/kitaplar/"+b.slug),...journal.map(j=>root+"/yazilar/"+j.slug),...pieces.map(p=>root+"/by-fi-collection/pinhan/"+p.slug),...content.filter(c=>c.kind==="article"&&!journal.some(j=>j.slug===c.slug)).map(c=>root+"/yazilar/"+c.slug),...content.filter(c=>c.kind==="poem").map(c=>root+"/siirler/"+c.slug),...content.filter(c=>c.kind==="collection"&&c.slug!=="pinhan").map(c=>root+"/by-fi-collection/"+c.slug),...author.books.flatMap(b=>[b.readerUrl,b.audioUrl].filter((p):p is string=>Boolean(p)))];
  const authorEntries=Array.from(new Set([root,...authorPaths])).map(path=>({url:path.startsWith(root)?authorCanonical(path):base+path,changeFrequency:"monthly" as const,priority:0.7}));
  const personalRequest=Boolean(personalOrigin&&isPersonalHost((await headers()).get("host")||""));
  if(personalRequest)return authorEntries.filter(entry=>entry.url.startsWith(personalOrigin!));
  return [
    ...authorEntries.filter(entry=>entry.url.startsWith(base)),
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/basili-kitap-yayini`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/e-kitap-yayini`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/sesli-kitap`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/yazar-sitesi`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/dijital-dagitim`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/yabanci-dil-ceviri`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/yayin-alanlarimiz`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kurucu-yazar`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/yazarlar/ibrahim-kaynar`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kitaplar/icimdeki-ibrahim`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/oku`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/dinle`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/basvuru`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/gizlilik`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/kvkk`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/kullanim-kosullari`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
