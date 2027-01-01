import type { Metadata } from "next";
import { getFigenWorld,contentRows } from "./worldData";
import {artworkEntries,journalEntries} from "./editorialData";
import FigenWorld from "./FigenWorld";
import AuthorSchema from "./AuthorSchema";
import {authorCanonical,publisherHome} from "./authorSeo";

export const metadata: Metadata = {
  title: { absolute: "Figen Yavuz | Resmî Yazar Sitesi, Kitapları ve Eserleri" },
  description: "Figen Yavuz’un kitaplarını, Bir Şifacının Kanadı e-kitap ve sesli kitabını, yazılarını ve By Fi Collection SYMBOL koleksiyonunu keşfedin.",
  alternates: { canonical: authorCanonical(), languages: { tr: authorCanonical(), en: authorCanonical("/yazarlar/figen-yavuz/en"), "x-default": authorCanonical() } },
  ...(process.env.VERCEL_ENV === "preview" ? {robots:{index:false,follow:false}} : {}),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: authorCanonical(),
    title: "Figen Yavuz | Resmî Yazar Sitesi",
    description: "Bazı yolculuklar insanı kendine götürür.",
    images: ["/figen-yavuz/portrait-izmir-foca-sketch.webp"],
  },
  twitter: { card: "summary_large_image", title: "Figen Yavuz | Resmî Yazar Sitesi", description: "Eserler, 22 Reader, 22 Audio ve By Fi Collection SYMBOL.", images: ["/figen-yavuz/portrait-izmir-foca-sketch.webp"] },
};

export const dynamic = "force-dynamic";
export default async function Page() {
  const [author,content] = await Promise.all([getFigenWorld(),contentRows()]);
  if (!author) return null;
  return <><AuthorSchema author={author}/><FigenWorld publisherHref={publisherHome} author={author} artworks={artworkEntries(content)} journalEntries={journalEntries(content)}/></>;
}


