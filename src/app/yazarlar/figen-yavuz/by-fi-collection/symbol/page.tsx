import type { Metadata } from "next";
import styles from "./symbol.module.css";
import home from "../../page.module.css";
import SymbolCountdown from "../../SymbolCountdown";
import SymbolCoverTitle from "../../SymbolCoverTitle";
import EditorialFrame from "../../EditorialFrame";
import Icon from "../../FigenIcon";
import {authorCanonical} from "../../authorSeo";

const root = "/yazarlar/figen-yavuz";
const cover = "/figen-yavuz/symbol-trio-transparent.png";
export const metadata: Metadata = {
  title: { absolute: "SYMBOL | By Fi Collection – Figen Yavuz" },
  description: "Görünmeyenin Görsel Dili. Figen Yavuz’un SYMBOL kitap koleksiyonu. Yayın tarihi 19 Şubat 2027.",
  alternates: { canonical: authorCanonical(root + "/by-fi-collection/symbol") },
  openGraph: { title: "SYMBOL · By Fi Collection", description: "Görünmeyenin Görsel Dili. Yayın tarihi: 19 Şubat 2027.", images: [cover] },
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
};
export default function SymbolPage() {
  return <EditorialFrame section="By Fi Collection">
    <section className={styles.symbolHero} aria-labelledby="symbol-title">
     <div className={home.world+" "+home.embeddedWorld}><div className={home.content+" "+home.embeddedContent}>
      <div className={home.collectionSection+" "+home.transparentCollection}>
       <div className={home.pinhanHero}>
        <div className={home.pinhanVisual}><SymbolCountdown/>
         <a className={home.pinhanScene} href={cover} target="_blank" rel="noreferrer" aria-label="SYMBOL koleksiyon görselini büyüt"><img src={cover} alt="SYMBOL serisinin üç kitabı" width={1536} height={1024} fetchPriority="high"/><span className={home.pinhanSceneZoom}><Icon name="gallery" size={17}/> Görseli büyüt</span></a>
        </div>
        <div className={home.pinhanIdentity}><SymbolCoverTitle id="symbol-title" primary/></div>
        <div className={home.pinhanActions}>
         <a className={home.pinhanContact+" "+home.signatureGold} href="#semboller"><span className={home.pinhanContactIcon}><Icon name="compass" size={22}/></span><span><strong>Sembolleri keşfet</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
         <a className={home.pinhanContact+" "+home.signatureGreen} href={root+"/iletisim?konu=symbol"}><span className={home.pinhanContactIcon}><Icon name="mail" size={22}/></span><span><strong>Koleksiyon hakkında bilgi al</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
        </div>
       </div>
      </div>
     </div></div>
    </section>
    <section id="semboller" className={styles.symbols} aria-labelledby="symbols-title">
      <h2 id="symbols-title">Koleksiyondan bir sembol</h2>
      <article className={styles.preview}>
        <img src="/figen-yavuz/pinhan-collection.webp" alt="PİNHAN sembolünün sanat, takı ve kitapçık uygulamaları" width={1344} height={756} loading="lazy"/>
        <div><span className={styles.eyebrow}>BY FI COLLECTION · SYMBOL</span><h3>PİNHAN</h3><p>Gizli, saklı, örtülü…</p><a href={root+"/by-fi-collection/pinhan"} className={styles.primary}>PİNHAN sembolünü incele <span aria-hidden="true">→</span></a></div>
      </article>
    </section>
  </EditorialFrame>;
}
