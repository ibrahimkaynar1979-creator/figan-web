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
         <div className={home.pinhanScene}><img src={cover} alt="SYMBOL serisinin üç kitabı" width={1536} height={1024} fetchPriority="high"/></div>
        </div>
        <div className={home.pinhanIdentity}><SymbolCoverTitle id="symbol-title" primary/></div>
        <div className={home.pinhanActions}>
         <a className={home.pinhanContact+" "+home.signatureGold} href={root+"/galeri/semboller"}><span className={home.pinhanContactIcon}><Icon name="compass" size={22}/></span><span><strong>Sembolik çalışmalarımı keşfet</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
         <a className={home.pinhanContact+" "+home.signatureGreen} href={root+"/iletisim?konu=symbol"}><span className={home.pinhanContactIcon}><Icon name="mail" size={22}/></span><span><strong>Koleksiyon hakkında bilgi al</strong><small>By Fi Collection · SYMBOL</small></span><span className={home.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
        </div>
       </div>
      </div>
     </div></div>
    </section>
  </EditorialFrame>;
}
