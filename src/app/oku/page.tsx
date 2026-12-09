import type { Metadata } from "next";
import InnerPageShell from "../_components/InnerPageShell";

export const metadata: Metadata = {
  title: "22 Reader",
  description: "22 Yayınevi’nin dijital okuma sayfası.",
};

export default function Page() {
  return (
    <InnerPageShell>
      <main className="seo-service-page">
        <section className="seo-service-scope">
          <div className="container seo-service-scope-card">
            <h1>22 Reader</h1>
            <div className="seo-service-scope-grid">
              <article>
                <div>
                  <h2>Bir Şifacının Kanadı</h2>
                  <p>Figen Yavuz</p>
                  <a className="btn primary" href="/oku/bir-sifacinin-kanadi">Kitabı Oku →</a>
                </div>
              </article>
              <article>
                <div>
                  <h2>İçimdeki İbrahim</h2>
                  <p>İbrahim Kaynar</p>
                  <a className="btn primary" href="/oku/icimdeki-ibrahim">Örnek Bölümleri Oku →</a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </InnerPageShell>
  );
}
