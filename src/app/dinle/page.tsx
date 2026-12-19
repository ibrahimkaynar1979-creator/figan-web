import type { Metadata } from "next";
import DigitalLibrary, { type DigitalBook } from "../_components/DigitalLibrary";
import { getAudiobookCatalog } from "../../lib/audiobookCurrent";

export const metadata: Metadata = {
  title: "22 Audio – Sesli Kitap Kütüphanesi",
  description: "22 Yayınevi sesli kitaplarını keşfedin ve 22 Audio ile dinleyin.",
  alternates: { canonical: "/dinle" },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const catalog = await getAudiobookCatalog();
  const books: DigitalBook[] = catalog.map(book => {
    const minutes = book.duration ? Math.floor(book.duration / 60) : 0;
    const duration = minutes > 0 ? (Math.floor(minutes / 60) ? Math.floor(minutes / 60) + " sa " : "") + (minutes % 60) + " dk" : "";
    return {
      slug: book.slug, title: book.title, author: book.author,
      coverUrl: book.coverUrl, href: "/dinle/" + book.slug,
      format: ["SESLİ KİTAP", duration, book.voice ? book.voice + " sesi" : ""].filter(Boolean).join(" · "),
      action: "Dinlemeye Başla",
      detailHref: book.slug === "bir-sifacinin-kanadi" ? "/yazarlar/figen-yavuz" : undefined,
      detailLabel: "Yazarı keşfet",
    };
  });
  return <DigitalLibrary mode="audio" books={books} />;
}
