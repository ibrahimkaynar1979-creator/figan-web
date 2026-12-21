import type { AuthorProfile } from "../../_data/authors";
export default function AuthorSchema({author}: {author: AuthorProfile}) {
  const base = "https://www.22yayinevi.com";
  const url = base + "/yazarlar/figen-yavuz";
  const person = { "@type":"Person", "@id":url+"#author", name:author.name, url, image:base+"/figen-yavuz/portrait-izmir-foca-sketch.webp", jobTitle:["Yazar","Şair","Yayıncı"], worksFor:{"@id":base+"/#organization"} };
  const books = author.books.map(b=>({"@type":"Book","@id":url+"#"+b.slug,name:b.title,alternateName:b.subtitle,author:{"@id":url+"#author"},publisher:{"@id":base+"/#organization"},image:base+b.cover,datePublished:b.year,inLanguage:"tr",url:b.readerUrl ? base+b.readerUrl : url+"#kitaplar",genre:b.genre}));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[person,...books]}).replace(/</g,"\\u003c")}}/>;
}
