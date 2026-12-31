import type { Metadata } from "next";
import styles from "./symbol.module.css";
import SymbolCountdown from "../../SymbolCountdown";
import AgencyCredit from "../../AgencyCredit";

const root = "/yazarlar/figen-yavuz";
export const metadata: Metadata = {
  title: { absolute: "SYMBOL | By Fi Collection – Figen Yavuz" },
  description: "Görünmeyenin Görsel Dili. Figen Yavuz’un SYMBOL kitap koleksiyonu. Yayın tarihi 19 Şubat 2027.",
  alternates: { canonical: root + "/by-fi-collection/symbol" },
  openGraph: { title: "SYMBOL · By Fi Collection", description: "Görünmeyenin Görsel Dili. Yayın tarihi: 19 Şubat 2027.", images: ["/figen-yavuz/symbol-collection-2027.webp"] },
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
};

export default function SymbolPage() {
  return <main className={styles.page}>
    <header className={styles.header}>
      <a href={root} className={styles.wordmark}>figenyavuz.com</a>
      <a href={root+"#by-fi-collection"} className={styles.back}>‹ Yazar sitesine dön</a>
    </header>
    <section className={styles.hero} aria-labelledby="symbol-title">
      <div className={styles.imageStage}><SymbolCountdown/><img src="/figen-yavuz/symbol-collection-2027.webp" alt="Zümrüt yeşili fonda üç SYMBOL kitabı: 1, 2 ve 3. cilt" width={1536} height={1024} fetchPriority="high"/></div>
      <div className={styles.copy}>
        <h1 id="symbol-title">SYMBOL</h1>
        <div className={styles.brand}>BY FI COLLECTION</div>
        <p className={styles.subtitle}>Görünmeyenin Görsel Dili</p>
        <a className={styles.primary} href="#semboller">Sembolleri keşfet <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section id="semboller" className={styles.symbols} aria-labelledby="symbols-title">
      <h2 id="symbols-title">Koleksiyondan bir sembol</h2>
      <article className={styles.preview}>
        <img src="/figen-yavuz/pinhan-collection.webp" alt="PİNHAN sembolünün sanat, takı ve kitapçık uygulamaları" width={1344} height={756} loading="lazy"/>
        <div><span className={styles.eyebrow}>BY FI COLLECTION · SYMBOL</span><h3>PİNHAN</h3><p>Gizli, saklı, örtülü…</p><a href={root+"/by-fi-collection"} className={styles.primary}>PİNHAN sembolünü incele <span aria-hidden="true">→</span></a></div>
      </article>
    </section>
    <footer className={styles.footer}><a href={root}>Figen Yavuz</a><a href={root+"/iletisim"}>İletişim</a><a href="/">22 Yayınevi</a></footer>
    <AgencyCredit/>
  </main>;
}
