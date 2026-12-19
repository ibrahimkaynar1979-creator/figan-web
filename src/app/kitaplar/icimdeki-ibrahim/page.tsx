import type { Metadata } from "next";
import Image from "next/image";
import PublishingReels from "../../_components/PublishingReels";

export const metadata: Metadata = {
  title: "İçimdeki İbrahim – Âsaf Hâlet Çelebi’yi Ararken",
  description: "İbrahim Kaynar’ın İçimdeki İbrahim – Âsaf Hâlet Çelebi’yi Ararken kitabı. 22 Yayınevi.",
  alternates:{canonical:"/kitaplar/icimdeki-ibrahim"},
};

const bookSchema = {
  "@context":"https://schema.org",
  "@type":"Book",
  name:"İçimdeki İbrahim – Âsaf Hâlet Çelebi’yi Ararken",
  author:{
    "@type":"Person",
    name:"İbrahim Kaynar",
    url:"https://www.22yayinevi.com/yazarlar/ibrahim-kaynar",
  },
  publisher:{ "@id":"https://www.22yayinevi.com/#organization" },
  inLanguage:"tr",
  url:"https://www.22yayinevi.com/kitaplar/icimdeki-ibrahim",
};

export default function Page(){
  return (
    <main className="seo-book-page">
      <PublishingReels />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(bookSchema)}}/>
      <div className="container seo-book-grid">
        <div className="seo-book-cover">
          <Image
            src="/icimdeki-ibrahim-mockup.png"
            alt="İçimdeki İbrahim kitap kapağı"
            width={900}
            height={1100}
            sizes="(max-width: 760px) calc(100vw - 32px), 40vw"
            loading="eager"
            priority
          />
        </div>
        <div className="seo-book-copy">
          <a className="legal-back" href="/">← 22 Yayınevi</a>
          <p className="eyebrow"><span/>KİTAP</p>
          <h1>İçimdeki İbrahim</h1>
          <h2>Âsaf Hâlet Çelebi’yi Ararken</h2>
          <p>İbrahim Kaynar’ın şiir, hafıza ve edebiyatın izinde kişisel bir yolculuğa dönüştürdüğü eser.</p>
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap"}}><a className="btn primary" href="/oku/icimdeki-ibrahim">22 Reader’da Önizle <b>→</b></a><a className="btn secondary" href="/yazarlar/ibrahim-kaynar">Yazarı Görün <b>→</b></a></div>
        </div>
      </div>
    </main>
  );
}