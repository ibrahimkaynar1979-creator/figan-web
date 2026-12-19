import type { Metadata } from "next";
import DigitalLibrary, { type DigitalBook } from "../_components/DigitalLibrary";
import { getPanelRepository } from "../panel/_server/repository";

export const metadata: Metadata = {
  title: "22 Reader – E-Kitap Kütüphanesi",
  description: "22 Yayınevi e-kitaplarını keşfedin ve 22 Reader ile okuyun.",
  alternates: { canonical: "/oku" },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const books: DigitalBook[] = [
    {
      slug: "bir-sifacinin-kanadi", title: "Bir Şifacının Kanadı",
      author: "Figen Yavuz", coverUrl: "/bir_sifaci_png.png",
      href: "/oku/bir-sifacinin-kanadi", format: "E-KİTAP · 22 READER",
      action: "Okumaya Başla", detailHref: "/yazarlar/figen-yavuz", detailLabel: "Yazarı keşfet",
    },
    {
      slug: "icimdeki-ibrahim", title: "İçimdeki İbrahim",
      author: "İbrahim Kaynar", coverUrl: "/icimdeki-ibrahim-mockup.png",
      href: "/oku/icimdeki-ibrahim", format: "OKUMA ÖNİZLEMESİ",
      action: "Önizlemeyi Aç", detailHref: "/kitaplar/icimdeki-ibrahim",
    },
  ];
  try {
    const published = await getPanelRepository().listBooks();
    for (const book of published) {
      if (book.status !== "Yayında" || !book.epubUrl || !/^[a-z0-9-]+$/.test(book.slug) || book.slug === "blop-test" || books.some(existing => existing.slug === book.slug)) continue;
      books.push({
        slug: book.slug, title: book.title, author: book.author || "22 Yayınevi",
        coverUrl: book.coverUrl, href: "/oku/" + book.slug, format: "E-KİTAP · 22 READER",
        action: "Okumaya Başla",
      });
    }
  } catch {
    // Keep the existing public titles accessible if the managed catalog is unavailable.
  }
  return <DigitalLibrary mode="reader" books={books} />;
}
