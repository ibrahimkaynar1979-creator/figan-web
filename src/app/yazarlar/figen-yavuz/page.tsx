import type { Metadata } from "next";
import { getAuthor } from "../../_data/authors";
import FigenWorld from "./FigenWorld";

export const metadata: Metadata = {
  title: { absolute: "Figen Yavuz | Resmî Yazar Sitesi" },
  description: "Figen Yavuz'un eserleri, Bir Şifacının Kanadı e-kitap ve sesli kitap, By Fi Collection PİNHAN ve sanatsal dünyası.",
  alternates: { canonical: "/yazarlar/figen-yavuz" },
  openGraph: {
    title: "Figen Yavuz | Resmî Yazar Sitesi",
    description: "Bazı yolculuklar insanı kendine götürür.",
    images: ["/figen-yavuz/portrait-color-v4.webp"],
  },
  twitter: { card: "summary_large_image", title: "Figen Yavuz | Resmî Yazar Sitesi", description: "Eserler, 22 Reader, 22 Audio ve By Fi Collection PİNHAN.", images: ["/figen-yavuz/portrait-color-v4.webp"] },
};

export default function Page() {
  const author = getAuthor("figen-yavuz");
  if (!author) return null;
  return <FigenWorld author={author} />;
}

