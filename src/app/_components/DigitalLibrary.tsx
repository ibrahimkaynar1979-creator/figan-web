import InnerPageShell from "./InnerPageShell";

export type DigitalBook = {
  slug: string;
  title: string;
  author: string;
  coverUrl?: string | null;
  href: string;
  format: string;
  action: string;
  detailHref?: string;
  detailLabel?: string;
};

export default function DigitalLibrary({ mode, books }: { mode: "reader" | "audio"; books: DigitalBook[] }) {
  const reader = mode === "reader";
  return (
    <InnerPageShell>
      <main className="v9-catalog">
        <section className="v9-catalog-head">
          <a href="/" className="v9-library-textlink">← 22 Yayınevi</a>
          <nav className="v9-catalog-tabs" aria-label="Dijital kütüphane">
            <a href="/oku" aria-current={reader ? "page" : undefined}>22 Reader · E-Kitaplar</a>
            <a href="/dinle" aria-current={!reader ? "page" : undefined}>22 Audio · Sesli Kitaplar</a>
          </nav>
          <h1>{reader ? "Her kitap," : "Her hikâye,"}<br /><em>{reader ? "yeni bir dünya." : "yeni bir ses."}</em></h1>
          <p>{reader ? "Dijital kütüphanemizdeki eserleri keşfedin ve 22 Reader ile okumaya başlayın." : "22 Audio ile seslendirilmiş eserleri keşfedin ve dinlemeye başlayın."}</p>
        </section>
        <section className="v9-catalog-shelf" aria-label={reader ? "E-kitaplar" : "Sesli kitaplar"}>
          <h2>{reader ? "E-Kitaplar" : "Sesli Kitaplar"}</h2>
          <div className="v9-catalog-grid">
            {books.map(book => (
              <article key={book.slug} className="v9-catalog-book">
                <a className="v9-catalog-cover" href={book.href} aria-label={book.title + " – " + book.action}>
                  {book.coverUrl ? <img src={book.coverUrl} alt={book.title + " kitap kapağı"} loading="lazy" /> : <span>{book.title}</span>}
                </a>
                <div className="v9-catalog-book-copy">
                  <p className="v9-library-label">{book.format}</p>
                  <h3><a href={book.href}>{book.title}</a></h3>
                  <p>{book.author}</p>
                  <div className="v9-library-actions">
                    <a className="v9-library-button" href={book.href}>{book.action} <span aria-hidden="true">{reader ? "→" : "▶"}</span></a>
                    {book.detailHref && <a className="v9-library-textlink" href={book.detailHref}>{book.detailLabel || "Kitabı incele"} →</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </InnerPageShell>
  );
}
