import type { Metadata } from "next";
import { getAuthor } from "../../_data/authors";
import FigenWorld from "./FigenWorld";

export const metadata: Metadata = {
  title: { absolute: "Figen Yavuz | Resmî Yazar Sitesi" },
  description: "Figen Yavuz'un yazar dünyası, eserleri, Bir Şifacının Kanadı, e-kitap ve sesli kitap.",
  alternates: { canonical: "/yazarlar/figen-yavuz" },
  openGraph: {
    title: "Figen Yavuz | Resmî Yazar Sitesi",
    description: "Bazı yolculuklar insanı kendine götürür.",
    images: ["/figen-yavuz/portrait-front.webp"],
  },
};

export default function Page() {
  const author = getAuthor("figen-yavuz");
  if (!author) return null;
  return <FigenWorld author={author} />;
}
