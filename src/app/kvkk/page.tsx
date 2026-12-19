import type { Metadata } from "next";
export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };
import PublishingReels from "../_components/PublishingReels";
export default function KvkkPage(){
  return (
    <main className="legal-page">
      <PublishingReels />
      <div className="legal-page-inner">
        <a className="legal-back" href="/">← Ana sayfaya dön</a>
        <h1>KVKK Aydınlatma</h1>
        <p>Bu metin, 22 Yayınevi web sitesi üzerinden bizimle iletişime geçen kişilere yönelik genel kişisel veri işleme bilgilendirmesidir.</p>
        <h2>Çevrim içi yayın başvurusu</h2><p>Yayın başvuru formundaki iletişim bilgileriniz, eser bilgileri ve eklediğiniz dosya, yalnızca gönder düğmesine bastığınızda başvuru değerlendirmesi ve sizinle iletişim kurulması amacıyla kaydedilir. Eser dosyaları herkese açık değildir; yetkili yayınevi yönetimi tarafından erişilebilir. Başvurunuzun durumu, dosyanız veya silme talebiniz için info@22yayinevi.com adresinden iletişim kurabilirsiniz.</p><h2>İşlenebilecek veriler</h2>
        <p>Ad-soyad, telefon, e-posta, mesaj içeriği, gönderilen eser veya dosyalara ilişkin bilgiler ve iletişim sürecinde tarafınızca paylaşılan diğer veriler işlenebilir.</p>
        <h2>İşleme amaçları</h2>
        <p>Verileriniz; başvuruların değerlendirilmesi, yayıncılık hizmetlerinin planlanması, talep ve sorulara yanıt verilmesi, iletişim süreçlerinin yürütülmesi ve gerekli kayıtların tutulması amaçlarıyla kullanılabilir.</p>
        <h2>Başvuru ve iletişim</h2>
        <p>Kişisel verilerinizle ilgili talepleriniz için <a href="mailto:info@22yayinevi.com">info@22yayinevi.com</a> adresine yazabilirsiniz.</p>
        <p><strong>Not:</strong> Bu sayfa web sitesi için genel bilgilendirme niteliğindedir; yürütülen işleme faaliyetlerinin kapsamına göre ayrıca ayrıntılı aydınlatma metinleri hazırlanabilir.</p>
      </div>
    </main>
  );
}