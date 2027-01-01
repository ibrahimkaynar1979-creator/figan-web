import type { AuthorProfile } from "../../_data/authors";
import {authorCanonical} from "./authorSeo";

export default function AuthorSchema({author}: {author: AuthorProfile}) {
  const base = "https://www.22yayinevi.com";
  const url = authorCanonical().replace(/\/$/,"");
  const absolute = (value?: string) => {
    if (!value) return undefined;
    try {
      const address = new URL(value, base);
      return address.protocol === "https:" ? address.href : undefined;
    } catch { return undefined; }
  };
  const person = {
    "@type": "Person",
    "@id": url + "#author",
    name: author.name,
    url,
    image: base + "/figen-yavuz/portrait-izmir-foca-sketch.webp",
    jobTitle: ["Yazar", "Şair", "Yayıncı"],
    worksFor: {"@id": base + "/#organization"}
  };
  const books = author.books.map(b => ({
    "@type": "Book",
    "@id": url + "#" + b.slug,
    name: b.title,
    alternateName: b.subtitle || undefined,
    description: b.description || undefined,
    author: {"@id": url + "#author"},
    publisher: b.publisher === "22 Yayınevi" ? {"@id": base + "/#organization"} : b.publisher ? {"@type":"Organization",name:b.publisher} : undefined,
    image: absolute(b.cover),
    datePublished: /^\d{4}(-\d{2}(-\d{2})?)?$/.test(b.year || "") ? b.year : undefined,
    inLanguage: b.language || "tr",
    isbn: b.isbn || undefined,
    url: url + "/kitaplar/" + encodeURIComponent(b.slug),
    genre: b.genre || undefined
  }));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[person,...books]}).replace(/</g,"\\u003c")}}/>;
}
