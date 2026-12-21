import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gizlilik Politikası", alternates: { canonical: "/gizlilik" } };
import PublishingReels from "../_components/PublishingReels";
export default function GizlilikPage(){
  return (
    <main className="legal-page">
      <PublishingReels />
      <div className="legal-page-inner">
        <a className="legal-back" href="/">← Ana sayfaya dön</a>
        <h1>Gizlilik Politikası</h1>
        <p>Bu sayfa, 22 Yayınevi web sitesini ziyaret ettiğinizde paylaştığınız bilgilerin hangi amaçlarla kullanılabileceğine ilişkin genel bilgilendirmeyi içerir.</p>
        <h2>Çevrim içi yayın başvurusu</h2><p>Yayın başvuru formundaki iletişim bilgileriniz, eser bilgileri ve eklediğiniz dosya, yalnızca gönder düğmesine bastığınızda başvuru değerlendirmesi ve sizinle iletişim kurulması amacıyla kaydedilir. Eser dosyaları herkese açık değildir; yetkili yayınevi yönetimi tarafından erişilebilir. Başvurunuzun durumu, dosyanız veya silme talebiniz için info@22yayinevi.com adresinden iletişim kurabilirsiniz.</p><h2>İletişim bilgileri</h2>
        <p>WhatsApp, telefon veya e-posta üzerinden bizimle iletişime geçtiğinizde paylaştığınız ad, iletişim bilgisi, dosya ve mesaj içeriği yalnızca talebinizi değerlendirmek, size dönüş yapmak ve yayıncılık hizmetleri hakkında iletişim kurmak amacıyla kullanılabilir.</p>
        <h2>Figen Yavuz bülteni</h2>
        <p>Bülten formu aracılığıyla gönderdiğiniz e-posta adresi ve abonelik onayı, yeni yazılar ve duyurular hakkında iletişim kurmak üzere kaydedilir. Abonelikten ayrılmak veya kaydınızın silinmesini istemek için <a href="mailto:info@22yayinevi.com">info@22yayinevi.com</a> adresine başvurabilirsiniz.</p>
        <h2>Teknik veriler</h2>
        <p>Web sitesi performansı, güvenliği ve kullanım deneyimini geliştirmek amacıyla standart teknik kayıtlar ve anonim kullanım verileri işlenebilir.</p>
        <h2>Üçüncü taraflar</h2>
        <p>Site üzerinde WhatsApp gibi üçüncü taraf hizmetlere yönlendiren bağlantılar bulunabilir. Bu hizmetlerin kendi gizlilik koşulları geçerlidir.</p>
        <h2>İletişim</h2>
        <p>Gizlilik ile ilgili sorularınız için <a href="mailto:info@22yayinevi.com">info@22yayinevi.com</a> adresinden bize ulaşabilirsiniz.</p>
      </div>
    </main>
  );
}
