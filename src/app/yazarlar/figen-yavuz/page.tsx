import type { Metadata } from "next";
import { getFigenWorld } from "./worldData";
import FigenWorld from "./FigenWorld";
import AuthorSchema from "./AuthorSchema";

export const metadata: Metadata = {
  title: { absolute: "Figen Yavuz | Resmî Yazar Sitesi, Kitapları ve Eserleri" },
  description: "Figen Yavuz’un kitaplarını, Bir Şifacının Kanadı e-kitap ve sesli kitabını, yazılarını ve By Fi Collection PİNHAN koleksiyonunu keşfedin.",
  alternates: { canonical: "/yazarlar/figen-yavuz", languages: { tr: "/yazarlar/figen-yavuz", en: "/yazarlar/figen-yavuz/en", "x-default": "/yazarlar/figen-yavuz" } },
  ...(process.env.VERCEL_ENV === "preview" ? {robots:{index:false,follow:false}} : {}),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/yazarlar/figen-yavuz",
    title: "Figen Yavuz | Resmî Yazar Sitesi",
    description: "Bazı yolculuklar insanı kendine götürür.",
    images: ["/figen-yavuz/portrait-izmir-foca-sketch.webp"],
  },
  twitter: { card: "summary_large_image", title: "Figen Yavuz | Resmî Yazar Sitesi", description: "Eserler, 22 Reader, 22 Audio ve By Fi Collection PİNHAN.", images: ["/figen-yavuz/portrait-izmir-foca-sketch.webp"] },
};

export const dynamic = "force-dynamic";
export default async function Page() {
  const author = await getFigenWorld();
  if (!author) return null;
  return <><AuthorSchema author={author}/><FigenWorld author={author}/></>;
}

