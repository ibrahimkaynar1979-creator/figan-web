import Image from "next/image";
import type { AuthorProfile } from "../../_data/authors";

export default function AuthorPageView({ author }: { author: AuthorProfile }) {
  const book = author.books.find((item) => item.featured) ?? author.books[0];
  return (
    <main id="top" className="author-platform-shell v11-author">
      <header className="v11-author-nav">
        <a href="#top" className="v11-author-name">{author.name}<small>{author.role}</small></a>
        <nav aria-label="Yazar sayfası"><a href="#son-kitap">Son kitap</a><a href="#hakkinda">Hakkında</a><a href="#kitaplar">Kitaplık</a><a href="#yazilar">Yazılar</a><a href="/oku">22 Reader</a><a href="/dinle">22 Audio</a></nav>
        <a href="/" className="v11-author-publisher">22 Yayınevi ↗</a>
      </header>
      <section className="v11-author-hero">
        <div><p className="v11-eyebrow">22 YAYINEVİ · YAZAR DÜNYASI</p><h1>{author.name}</h1><blockquote>“{author.heroQuote}”</blockquote><p>{author.bio}</p><a className="v11-button" href="#son-kitap">Kitabımı keşfedin →</a></div>
        {book && <div className="v11-author-cover"><Image src={book.cover} alt={book.title + " kitap kapağı"} width={700} height={850} sizes="(max-width: 700px) 85vw, 38vw" priority /></div>}
      </section>
      {book && <section id="son-kitap" className="v11-author-section v11-author-feature">
        <div className="v11-author-book-visual"><Image src={book.cover} alt={book.title} width={600} height={800} sizes="(max-width: 700px) 70vw, 32vw"/></div>
        <div><p className="v11-eyebrow">ÖNE ÇIKAN ESER · {book.year}</p><h2>{book.title}</h2><p className="v11-author-subtitle">{book.subtitle}</p><p> Bazen en derin acılar en güzel kanatları büyütür…</p><div className="v11-cta-row">{book.readerUrl && <a className="v11-button" href={book.readerUrl}>E-kitabı okuyun →</a>}{book.audioUrl && <a className="v11-button v11-secondary" href={book.audioUrl}>Sesli kitabı dinleyin ▶</a>}{book.printUrl && <a className="v11-button v11-secondary" href={book.printUrl} target="_blank" rel="noreferrer">Basılı kitap hakkında bilgi alın ↗</a>}</div></div>
      </section>}
      {book && <section className="v11-author-section" aria-label="Dijital kitap deneyimleri">
        <h2>Bir kitap. <em>İki dijital deneyim.</em></h2>
        <div className="v11-author-experiences">
          {book.readerUrl && <article><p className="v11-eyebrow">22 READER · E-KİTAP</p><h3>Okuma deneyimi</h3><p>{book.reader?.chapterCount} bölüm · {book.reader?.estimatedReadTime} · {book.reader?.format}</p><p>Yazı boyutu ve tema seçenekleri, bölüm seçimi ve arama.</p><a className="v11-button" href={book.readerUrl}>Okumaya başla →</a></article>}
          {book.audioUrl && <article><p className="v11-eyebrow">22 AUDIO · SESLİ KİTAP</p><h3>Dinleme deneyimi</h3><p>{book.audio?.narrator} sesi · {book.audio?.chapters} bölüm · {book.audio?.duration}</p><p>Gerçek sesli kitap oynatıcısında bölüm seçimi, hız ve uyku zamanlayıcısı.</p><a className="v11-button" href={book.audioUrl}>Oynatıcıyı aç ▶</a></article>}
        </div>
      </section>}
      <section id="hakkinda" className="v11-author-section v11-author-bio"><p className="v11-eyebrow">YAZARI TANIYIN</p><h2>{author.name}</h2><p>{author.bio}</p></section>
      <section id="kitaplar" className="v11-author-section"><h2>Kitaplık</h2><div className="v11-author-books">{author.books.map((item)=><article key={item.slug}><Image src={item.cover} alt={item.title} width={200} height={260}/><div><p>{item.year} · {item.genre}</p><h3>{item.title}</h3><div className="v11-cta-row">{item.readerUrl && <a href={item.readerUrl}>Oku →</a>}{item.audioUrl && <a href={item.audioUrl}>Dinle →</a>}{item.printUrl && <a href={item.printUrl} target="_blank" rel="noreferrer">Basılı kitap ↗</a>}</div></div></article>)}</div></section>
      <section id="yazilar" className="v11-author-section"><h2>Yazılar ve etkinlikler</h2>{author.articles.filter(item=>item.href !== "#").map(item=><a key={item.href} href={item.href}>{item.title} →</a>)}{!author.articles.some(item=>item.href !== "#") && <p>Bu sayfada henüz yayımlanmış yazı bulunmuyor.</p>}{author.events.map(event=><p key={event.title}>{event.title} · {event.date} · {event.place}</p>)}<a href="mailto:info@22yayinevi.com" className="v11-button v11-secondary">Yayıneviyle iletişime geçin →</a></section>
      <footer className="v11-author-footer"><div><h2>{author.name}</h2><p>Yayın dünyası 22 Yayınevi tarafından oluşturuldu.</p></div><nav aria-label="Alt bağlantılar"><a href="#top">Başa dön</a><a href="#hakkinda">Hakkında</a><a href="#kitaplar">Kitaplık</a><a href="/gizlilik">Gizlilik</a><a href="/">22 Yayınevi</a></nav></footer>
    </main>
  );
}
