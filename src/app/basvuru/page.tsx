import type { Metadata } from "next";
import InnerPageShell from "../_components/InnerPageShell";
import ApplicationForm from "./ApplicationForm";
export const metadata: Metadata = { title: "Yayın Başvurusu", description: "22 Yayınevi ile kitap dosyanızı ve yayın hedefinizi değerlendirmeye hazırlayın.", alternates:{canonical:"/basvuru"} };
export default async function Page({searchParams}:{searchParams:Promise<{tip?:string}>}) {
  const {tip}=await searchParams;
  return <InnerPageShell><main className="v11-application"><div className="v11-application-intro"><p className="v11-eyebrow">22 YAYINEVİ · YAYIN BAŞVURUSU</p><h1>Bir dosyadan, <em>yeni bir yayın dünyasına.</em></h1><p>Yayın hedefinizi ve ihtiyaçlarınızı paylaşın. Başvurunuzu hazırlayın, dilerseniz eser dosyanızı ekleyin ve kontrol ettikten sonra doğrudan yayınevine iletin.</p></div><ApplicationForm founder={tip==="kurucu"}/></main></InnerPageShell>;
}
