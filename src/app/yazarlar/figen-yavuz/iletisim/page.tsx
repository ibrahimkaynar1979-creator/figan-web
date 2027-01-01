import type {Metadata} from "next";
import EditorialFrame from "../EditorialFrame";
import ContactForm from "./ContactForm";
import {authorCanonical,publisherHome} from "../authorSeo";
import styles from "../editorial.module.css";
export const metadata: Metadata={title:{absolute:"İletişim | Figen Yavuz"},description:"Figen Yavuz, kitapları, By Fi Collection ve yayıncılık hakkında iletişim.",alternates:{canonical:authorCanonical("/yazarlar/figen-yavuz/iletisim")},...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})};
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string;konu?:string;parca?:string}>}){
 const query=await searchParams;const en=query.lang==="en";const t=(tr:string,english:string)=>en?english:tr;
 return <EditorialFrame section={t("İletişim","Contact")} english={en}><div className={styles.headline}><h1>{t("İletişim","Contact")}</h1><p>{t("Kitaplar, yazılar, koleksiyon ve iş birlikleri hakkında bize ulaşın.","Get in touch about books, writing, collections and collaborations.")}</p></div>
 <div className={styles.contactLayout}><aside className={styles.contactInfo}><img src="/figen-yavuz/portrait-profile-full.webp" alt={t("Figen Yavuz profil portresi","Figen Yavuz profile portrait")}/><div><h2>Figen Yavuz</h2><p>{t("Yazar · Şair · Yayıncı","Author · Poet · Publisher")}</p><a href="mailto:info@22yayinevi.com">info@22yayinevi.com</a><p><a href={publisherHome}>{t("22 Yayınevi iletişim ve yayıncılık","22 Publishing contact and publishing")} →</a></p></div></aside>
 <ContactForm english={en} initialTopic={typeof query.konu==="string"?query.konu:""} part={typeof query.parca==="string"?query.parca.slice(0,100):""}/></div></EditorialFrame>
}

