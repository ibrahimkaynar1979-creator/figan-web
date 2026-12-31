"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { AuthorProfile } from "../../_data/authors";
import styles from "./page.module.css";
import moreStyles from "./library.module.css";
import AuthorFooter from "./AuthorFooter";
import SymbolCountdown from "./SymbolCountdown";
import SymbolCoverTitle from "./SymbolCoverTitle";
import NewsletterForm from "./NewsletterForm";
import {formatDuration} from "./formatDuration";

type IconName = "book" | "reader" | "pen" | "compass" | "mail" | "user" | "arrow" | "chevron" | "headphones" | "gallery" | "link" | "menu" | "close" | "play";
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    book: <><path d="M12 7c-2.7-2-6-2.6-9-1.5v14c3-1 6.3-.4 9 1.5 2.7-1.9 6-2.5 9-1.5v-14c-3-1.1-6.3-.5-9 1.5Z"/><path d="M12 7v14"/></>,
    reader: <><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 7h8M8 10h8M8 13h6M8 17h3"/><path d="M5 18h14"/></>,
    pen: <><path d="m15 5 4 4M4 20l5-1 12-12a2.8 2.8 0 0 0-4-4L5 15l-1 5Z"/></>,
    compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/></>,
    mail: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    user: <><circle cx="12" cy="7.5" r="4"/><path d="M4.5 21v-2.2a7.5 7.5 0 0 1 15 0V21"/></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    headphones: <><path d="M3 13v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/></>,
    gallery: <><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="m3 17 5-5 4 4 4-7 5 6"/></>,
    link: <><path d="m10 14 4-4m-7 7-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 0 1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(2 0)"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    play: <path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const heroPortrait = "/figen-yavuz/portrait-izmir-foca-sketch.webp";
const front = "/figen-yavuz/portrait-front.webp";
const profile = "/figen-yavuz/portrait-profile.webp";
const bookWorld = "/figen-yavuz/book-world.webp";
const pinhan = "/figen-yavuz/pinhan-collection.webp";
const symbol = "/figen-yavuz/symbol-collection-2027.webp";
export default function FigenWorld({ author, initialEnglish = false }: { author: AuthorProfile; initialEnglish?: boolean }) {
  const en = initialEnglish;
  const [visibleSection, setVisibleSection] = useState("");
  const [navDocked,setNavDocked] = useState<{left:number;width:number}|null>(null);
  const navSlot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const sections = ["by-fi-collection", "kitaplar", "hakkinda", "galeri", "calismalar"];
        const slot = navSlot.current?.getBoundingClientRect();
        const dock = slot && slot.top <= 8 ? {left:Math.round(slot.left*100)/100,width:Math.round(slot.width*100)/100} : null;
        setNavDocked(previous => previous?.left===dock?.left && previous?.width===dock?.width ? previous : dock);
        const navBottom = dock ? 64 : Math.max(0, Math.min(slot?.bottom ?? 64, 82));
        const threshold = navBottom + Math.min(180, window.innerHeight * .22);
        const active = sections.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold).pop();
        setVisibleSection(active ? "#" + active : "");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    if (navSlot.current) observer.observe(navSlot.current);
    const hero = document.querySelector<HTMLElement>("#fy-top > div:first-child");
    if (hero) observer.observe(hero);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const [galleryFilter, setGalleryFilter] = useState<"all" | "portraits" | "symbols" | "literature">("all");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const swipe = useRef<number | null>(null);
  function setLanguage(next: boolean) {
    if (next !== en) window.location.assign("/yazarlar/figen-yavuz" + (next ? "/en" : "") + window.location.hash);
  }
  useEffect(() => {
    const original = document.documentElement.lang;
    document.documentElement.lang = en ? "en" : "tr";
    return () => { document.documentElement.lang = original; };
  }, [en]);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [lightboxScope, setLightboxScope] = useState<"gallery" | "collection">("gallery");
  const [pieceKey, setPieceKey] = useState<string | null>(null);
  const productDialog = useRef<HTMLDialogElement>(null);
  const productTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const dialog = productDialog.current;
    if (pieceKey && dialog && !dialog.open) {
      productTrigger.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    } else if (!pieceKey && dialog?.open) {
      dialog.close();
      productTrigger.current?.focus();
    }
  }, [pieceKey]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightbox && dialog && !dialog.open) {
      previousFocus.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    }
    if (!lightbox && dialog?.open) {
      dialog.close();
      previousFocus.current?.focus();
    }
  }, [lightbox]);
  const tr = (turkish: string, english: string) => en ? english : turkish;
  const book = author.books.find(b => b.featured) ?? author.books[0];
  const root="/yazarlar/figen-yavuz";
  const contact = "/yazarlar/figen-yavuz/iletisim" + (en ? "?lang=en" : "");
  const collectionContact = contact + (en ? "&" : "?") + "konu=pinhan";
  function pieceInquiry(name: string) {
    return collectionContact + "&parca=" + encodeURIComponent(name);
  }
  const pieces = [
    {key:"art",name:tr("Çerçeveli Sembol","Framed Symbol"),description:tr("PİNHAN sembolünün duvarda veya yaşam alanında sergilenen sanatsal yorumu.","An artistic interpretation of the PİNHAN symbol, displayed in a living space."),photo:styles.pieceArt},
    {key:"jewelry",name:tr("Sembol Kolye","Symbol Pendant"),description:tr("Sembolün anlamını her an yanınızda taşıyabileceğiniz takı yorumu.","A wearable interpretation of the symbol to keep close to you."),photo:styles.pieceJewelry},
    {key:"book",name:tr("Anlam Kitapçığı","Meaning Booklet"),description:tr("PİNHAN'ın anlamını ve düşünsel dünyasını sözle buluşturan kitapçık.","A booklet bringing the meaning and contemplative world of PİNHAN into words."),photo:styles.pieceBook},
  ];
  const selectedPiece = pieces.find(piece => piece.key === pieceKey);
  const gallery = [
    {src:front,title:tr("Siyah-beyaz portre","Black-and-white portrait"),category:"portraits"},
    {src:profile,title:tr("Suluboya profil","Watercolor profile"),category:"portraits"},
    {src:symbol,title:"SYMBOL · By Fi Collection",category:"symbols"},
    {src:heroPortrait,title:tr("Renkli sanatsal portre","Color artistic portrait"),category:"portraits"},
    {src:bookWorld,title:tr("Edebiyatın atmosferi","Literary atmosphere"),category:"literature"},
    ...author.books.filter(b=>b.cover).map(b=>({src:b.cover,title:b.title,category:"literature"})),
  ];
  const filteredGallery = gallery.filter(item => galleryFilter === "all" || item.category === galleryFilter);
  const previewGallery = lightboxScope === "collection" ? [{src:symbol,title:"SYMBOL · By Fi Collection",category:"symbols"}] : filteredGallery;
  function openImage(src: string, scope: "gallery" | "collection" = "gallery") {
    setLightboxScope(scope);
    setLightbox(src);
  }
  function changeImage(direction: number) {
    if (previewGallery.length < 2) return;
    const current = previewGallery.findIndex(item=>item.src===lightbox);
    setLightbox(previewGallery[(current+direction+previewGallery.length)%previewGallery.length].src);
  }
  const nav = [
    { id:"#kitaplar", label:tr("Kitaplarım","My books"), icon:"book" },
    { id:"#galeri", label:tr("Çizimler","Gallery"), icon:"gallery" },
    { id:book?.audioUrl || "/dinle", label:tr("Sesli kitap","Audiobooks"), icon:"headphones" },
    { id:book?.readerUrl || "/oku", label:tr("Dijital kitap","E-books"), icon:"reader" },
    { id:"#calismalar", label:tr("Çalışmalar","Writing"), icon:"pen" },
    { id:contact, label:tr("İletişim","Contact"), icon:"mail" },
    { id:"/", label:"22 Yayınevi", icon:"link" },
  ] as const;
  const quickNav = [...nav.slice(0, -1), { id:"#hakkinda", label:tr("Hakkında","About"), icon:"user" as const }];
  const sectionNav = [
    { href:"#by-fi-collection", icon:"compass", label:"By Fi" },
    { href:"#kitaplar", icon:"book", label:tr("Kitaplar","Books") },
    { href:"#hakkinda", icon:"user", label:tr("Yazar","Author") },
    { href:"#galeri", icon:"gallery", label:tr("Galeri","Gallery") },
    { href:"#calismalar", icon:"pen", label:tr("Yazılar","Writing") },
  ] as const;
  function navigateSection(e: MouseEvent<HTMLElement>) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = link?.getAttribute("href");
    if (!hash || !["#fy-top", "#bulten", ...sectionNav.map(item=>item.href)].includes(hash)) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    const navHeight = document.querySelector<HTMLElement>('[data-section-nav]')?.offsetHeight ?? 64;
    const offset = hash === "#fy-top" ? 0 : navHeight + 24;
    if (hash !== "#bulten") setVisibleSection(hash === "#fy-top" ? "" : hash);
    const top = hash === "#fy-top" ? 0 : Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
    window.scrollTo({top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }
  const cards = [
    { href:"/", icon:"book", title:"22 Yayınevi", subtitle:tr("Yayınevini keşfet","Explore the publisher") },
    { href:"#galeri", icon:"pen", title:tr("Çizimler","Gallery"), subtitle:tr("Galeri ve görseller","Artwork and portraits") },
    { href:"#calismalar", icon:"compass", title:tr("Çalışmalar","Writing"), subtitle:tr("Yazılar ve seçkiler","Writing and excerpts") },
  ] as const;
  return (
    <main className={styles.world} id="fy-top" lang={en ? "en" : "tr"} onClick={navigateSection}>
      <div className={styles.topWrap}>
        <header className={styles.header}>
          <a href="#fy-top" className={styles.siteWordmark} aria-label="Figen Yavuz ana sayfa">figenyavuz.com</a>
          <nav className={styles.desktopNav} aria-label={tr("Ana menü","Main menu")}>
            <a href="#hakkinda">{tr("Hakkında","About")}</a><a href="#kitaplar">{tr("Kitaplarım","Books")}</a><a href="#galeri">{tr("Galeri","Gallery")}</a><a href="#calismalar">{tr("Çalışmalar","Writing")}</a><a className={styles.collectionNav} href="#by-fi-collection">By Fi Collection</a><a href="/">{tr("22 Yayınevi","22 Publishing")}</a>
          </nav>
          <div className={styles.headerActions}>
            <button className={styles.menuButton} aria-label={tr("Menü","Menu")} aria-expanded={menuOpen} aria-controls="fy-menu" onClick={()=>setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} size={23}/></button>
            <div className={styles.language}><button aria-pressed={!en} onClick={()=>setLanguage(false)}>TR</button><span>|</span><button aria-pressed={en} onClick={()=>setLanguage(true)}>EN</button></div>
          </div>
          {menuOpen && <nav id="fy-menu" className={styles.dropdown} aria-label={tr("Sayfalar","Pages")}>{nav.map(n=><a key={n.id+n.label} href={n.id} onClick={()=>setMenuOpen(false)}><Icon name={n.icon}/>{n.label}<Icon name="chevron" size={16}/></a>)}<a href="#hakkinda" onClick={()=>setMenuOpen(false)}><Icon name="user"/>{tr("Hakkında","About")}<Icon name="chevron" size={16}/></a><a className={styles.collectionNav} href="#by-fi-collection" onClick={()=>setMenuOpen(false)}><Icon name="compass"/>By Fi Collection<Icon name="chevron" size={16}/></a></nav>}
        </header>
        <section className={styles.hero} aria-label={tr("Figen Yavuz","Figen Yavuz")}>
          <div className={styles.art}>
            <img className={styles.heroImage} src={heroPortrait} alt={tr("Figen Yavuz, Foça ve İzmir çizimleriyle sanatsal portre","Figen Yavuz, artistic portrait with Foça and İzmir sketches")} width={1448} height={1086} fetchPriority="high"/>
            <div className={styles.artFade}/>
          </div>
          <nav className={styles.rail} aria-label={tr("Hızlı erişim","Quick links")}>
            {quickNav.map(n=><a key={n.id+n.label} className={(visibleSection===n.id) ? styles.railActive : ""} aria-current={visibleSection===n.id ? "location" : undefined} href={n.id} title={n.label} aria-label={n.label}><Icon name={n.icon} size={19}/></a>)}
          </nav>
          <div className={styles.heroCopy}>
            <span className={styles.role}>{tr("YAZAR · ŞAİR · YAYINCI","AUTHOR · POET · PUBLISHER")}</span>
            <h1>{author.name}</h1>
            <blockquote>“{tr(author.heroQuote,"Some journeys lead us back to ourselves.")}”</blockquote>
            <p className={styles.credentials}>{tr("22 Yayınevi Kurucusu","Founder of 22 Publishing")} <span>|</span> {tr("Spiritüel Araştırmacı","Spiritual Researcher")}</p>
            <a className={`${styles.audioBar} ${styles.collectionBar}`} href={root+"/by-fi-collection/symbol"} aria-label={tr("By Fi Collection – SYMBOL koleksiyonunu keşfet","By Fi Collection – Explore the SYMBOL collection")}>
              <span className={styles.mediaCover}><img src={symbol} alt="" width={56} height={56}/></span>
              <span className={styles.audioCopy}><small>{tr("Koleksiyonu Keşfet","Explore the collection")}</small><strong>By Fi Collection</strong></span>
              <span className={styles.collectionBarMark} aria-hidden="true">by fi<span>COLLECTION</span></span>
              <span className={styles.playBtn}><Icon name="arrow" size={19}/></span>
            </a>
          </div>
          <div className={styles.shortcuts}>
            <a className={styles.bookCard} href="#kitaplar">
              <div className={styles.bookArt}/>
              <span className={styles.featureTag}><span>✦</span> {tr("Öne Çıkan","Featured")}</span>
              <div className={styles.bookCardText}><h2>{tr("Kitaplarım","My books")}</h2><p>{tr("Eserler ve edebiyat yolculuğu.","Books and literary journey.")}</p><span className={styles.circle}><Icon name="arrow"/></span></div>
            </a>
            <div className={styles.miniCards}>
              {cards.map(c=><a key={c.href} className={styles.miniCard} href={c.href}><span className={`${styles.miniIcon} ${c.href === "/" ? styles.publisherIcon : ""}`}>{c.href === "/" ? <img src="/22_yayinevi_logo_1.png" alt="" loading="lazy"/> : <Icon name={c.icon} size={21}/>}</span><span className={styles.cardCopy}><strong>{c.title}</strong><small>{c.subtitle}</small></span><Icon name="chevron" size={15}/></a>)}
            </div>
          </div>
          {book && <div className={styles.mediaBars} aria-label={tr("Dijital kitap erişimi","Digital book access")}>
            <a className={`${styles.formatCard} ${styles.signatureGreen} ${styles.heroFormat}`} href={book.audioUrl || "/dinle"} aria-label={tr("Şimdi Dinle: ","Listen now: ")+book.title}><span className={styles.formatIcon}><Icon name="headphones" size={22}/></span><span><strong>{tr("Şimdi dinle","Listen now")}</strong><small>{book.audio ? `22 Audio · ${formatDuration(book.audio.duration,en)} · ${book.audio.chapters} ${tr("bölüm","chapters")}`:"22 Audio"}</small></span><span className={styles.formatArrow}><Icon name="play" size={18}/></span></a>
            <a className={`${styles.formatCard} ${styles.formatReader} ${styles.signatureGold} ${styles.heroFormat}`} href={book.readerUrl || "/oku"} aria-label={tr("Şimdi Oku: ","Read now: ")+book.title}><span className={styles.formatIcon}><Icon name="reader" size={22}/></span><span><strong>{tr("Şimdi oku","Read now")}</strong><small>{book.reader ? `22 Reader · ${book.reader.chapterCount} ${tr("bölüm","chapters")} · ${book.reader.format}`:"22 Reader"}</small></span><span className={styles.formatArrow}><Icon name="arrow" size={18}/></span></a>
          </div>}
          <div className={styles.newsletter}>
            <a className={styles.newsBar} href="#bulten">
              <span className={styles.newsIcon}><Icon name="mail" size={23}/></span><span><strong>{tr("Bültene Katıl","Join the newsletter")}</strong><small>{tr("Yeni yazılar ve duyurular.","New writing and announcements.")}</small></span><span className={styles.subscribe}>{tr("Abone Ol","Subscribe")} <Icon name="arrow" size={15}/></span>
            </a>
          </div>
          <div className={styles.thumbRail} aria-label={tr("Görsel dünya","Visual world")}>
            {[{src:book?.cover||bookWorld,href:"#kitaplar",label:tr("Eserler","Books")},{src:symbol,href:"#by-fi-collection",label:"SYMBOL"},{src:profile,href:"#hakkinda",label:tr("Yazarı tanı","About")},{src:front,href:"#galeri",label:tr("Galeri","Gallery")}].map(item=><a key={item.href} href={item.href} aria-label={item.label}><img src={item.src} alt="" loading="lazy"/><span>{item.label}</span></a>)}
          </div>
        </section>
      </div>
      <div className={styles.content}>
        <div ref={navSlot} className={styles.sectionNavSlot}>
        <nav className={styles.sectionNav} data-section-nav data-docked={navDocked ? "true" : "false"} style={navDocked ? {left:navDocked.left,width:navDocked.width} : undefined} aria-label={tr("Bölüm gezintisi","Section navigation")}>
          <div>{sectionNav.map(item=><a key={item.href} href={item.href} aria-label={item.label} aria-current={visibleSection===item.href ? "location" : undefined}><Icon name={item.icon} size={19}/><small>{item.label}</small></a>)}</div>
        </nav>
        </div>
        <section className={styles.collectionSection} id="by-fi-collection" aria-labelledby="by-fi-title">
        <div className={styles.pinhanHero}>
          <div className={styles.pinhanVisual}>
            <SymbolCountdown en={en}/>
            <button type="button" className={styles.pinhanScene} onClick={()=>openImage(symbol,"collection")} aria-label={tr("SYMBOL koleksiyon görselini büyüt","Enlarge SYMBOL collection image")}>
              <img src={symbol} width={1536} height={1024} alt={tr("SYMBOL By Fi Collection kitap serisi, zümrüt yeşili fonda üç kitap","Three SYMBOL By Fi Collection volumes on an emerald green background")} loading="lazy"/>
              <span className={styles.pinhanSceneZoom}><Icon name="gallery" size={17}/>{tr("Görseli büyüt","View image")}</span>
            </button>
          </div>
          <div className={styles.pinhanIdentity}>
            <SymbolCoverTitle id="by-fi-title" en={en}/>
          </div>
          <div className={styles.pinhanActions}>
            <a className={`${styles.pinhanContact} ${styles.signatureGold}`} href={root+"/by-fi-collection/symbol"}><span className={styles.pinhanContactIcon}><Icon name="compass" size={22}/></span><span><strong>{tr("Koleksiyonu keşfet","Explore the collection")}</strong><small>By Fi Collection · SYMBOL</small></span><span className={styles.pinhanContactArrow}><Icon name="arrow" size={20}/></span></a>
            <a className={`${styles.pinhanContact} ${styles.signatureGreen}`} href={root+"/by-fi-collection/symbol"}>
              <span className={styles.pinhanContactIcon}><Icon name="mail" size={22}/></span>
              <span><strong>{tr("Koleksiyon hakkında bilgi al","Enquire about the collection")}</strong><small>By Fi Collection · SYMBOL</small></span>
              <span className={styles.pinhanContactArrow}><Icon name="arrow" size={20}/></span>
            </a>
          </div>
        </div>
        </section>
        <section className={styles.bookSection} id="kitaplar">
          <div className={styles.sectionHeading}><h2>{tr("Kitaplarım","My books")}</h2></div>
          {author.books.filter(b=>b.slug===book?.slug).map(b=><article key={b.slug} className={styles.featureBook}>
            <div className={styles.bookShowcase}>
              <div className={styles.coverStage}><img src={b.cover} alt={b.title} loading="lazy"/></div>
              <div className={styles.bookDetail}><span className={styles.bookEdition}>{[b.year,b.slug==="bir-sifacinin-kanadi"?tr("İÇSEL YOLCULUK","INNER JOURNEY"):b.genre].filter(Boolean).join(" · ")}</span><h3>{b.title}</h3><p className={styles.subtitle}>{b.slug==="bir-sifacinin-kanadi"?tr(b.subtitle,"The journey of returning to oneself"):b.subtitle}</p><p className={styles.bookByline}>{author.name}</p></div>
            </div>
            <div className={styles.bookAccess}>
              <p>{en?b.descriptionEn||b.description:b.description}</p>
              <dl className={styles.bookFacts}>
                {b.publisher&&<div><dt>{tr("Yayınevi","Publisher")}</dt><dd>{b.publisher}</dd></div>}
                {b.year && <div><dt>{tr("Yayın yılı","Year")}</dt><dd>{b.year}</dd></div>}
                {b.reader && <div><dt>{tr("Okuma süresi","Reading time")}</dt><dd>{en && b.slug==="bir-sifacinin-kanadi" ? "~ 1 hr 16 min" : b.reader.estimatedReadTime}</dd></div>}
                {b.audio && <div><dt>{tr("Sesli kitap süresi","Audio duration")}</dt><dd>{formatDuration(b.audio.duration,en)}</dd></div>}
              </dl>
              <div className={styles.bookFormats}>
                {b.audioUrl && <a className={`${styles.formatCard} ${styles.signatureGreen}`} href={b.audioUrl}><span className={styles.formatIcon}><Icon name="headphones" size={22}/></span><span><strong>{tr("Şimdi dinle","Listen now")}</strong><small>{b.audio ? `22 Audio · ${formatDuration(b.audio.duration,en)}${b.audio.chapters ? " · "+b.audio.chapters+" "+tr("bölüm","chapters") : ""}`:"22 Audio"}</small></span><span className={styles.formatArrow}><Icon name="play" size={18}/></span></a>}
                {b.readerUrl && <a className={`${styles.formatCard} ${styles.formatReader} ${styles.signatureGold}`} href={b.readerUrl}><span className={styles.formatIcon}><Icon name="reader" size={22}/></span><span><strong>{tr("Şimdi oku","Read now")}</strong><small>{b.reader ? `22 Reader · ${b.reader.chapterCount} ${tr("bölüm","chapters")} · ${b.reader.format}`:"22 Reader"}</small></span><span className={styles.formatArrow}><Icon name="arrow" size={18}/></span></a>}
                {b.printUrl && <a className={`${styles.formatCard} ${styles.printFormat}`} href={b.printUrl} target="_blank" rel="noreferrer"><span className={styles.formatIcon}><Icon name="book" size={23}/></span><span><strong>{tr("Basılı kitap hakkında bilgi","Printed book information")}</strong><small>{tr("WhatsApp ile iletişim","Contact via WhatsApp")}</small></span><span className={styles.formatArrow}><Icon name="arrow" size={18}/></span></a>}
              </div>
              <a className={styles.detailTextLink} href={root+"/kitaplar/"+b.slug}>{tr("Kitap detayını incele","Explore the book (Turkish)")} <Icon name="arrow" size={17}/></a>
            </div>
          </article>)}
          {author.books.some(b=>b.slug!==book?.slug) && <div className={styles.otherBooks}><h3>{tr("Diğer eserler","Other books")}</h3><div className={styles.bookShelf}>{author.books.filter(b=>b.slug!==book?.slug).map(b=><a key={b.slug} href={root+"/kitaplar/"+b.slug}><span className={styles.shelfCover}>{b.cover?<img src={b.cover} alt={b.title} loading="lazy"/>:<strong>{b.title}</strong>}</span><strong>{b.title}</strong><span>{tr("Eseri keşfet","Explore book")} <Icon name="arrow" size={15}/></span></a>)}</div></div>}
          <div className={styles.otherBooks}>
            <h3>{tr("Yayımlanmış kitaplarım","Published books")}</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12}}>
              {[
                ["Suskunluğun Parçası","1998",tr("Şiir","Poetry"),""],
                ["Figan Ay'ın 22'siydi",tr("Aralık 2016","December 2016"),tr("Şiir ve deneme","Poetry and essays"),"İkav Yayınları"],
                ["Bir Şifacının Kalp İzi","2021",tr("Kişisel gelişim ve spiritüel denemeler","Personal development and spiritual essays"),"Kamer Yayınları"],
                ["Bir Şifacının Parmak İzi","2022",tr("Kişisel gelişim ve ruhçuluk üzerine denemeler","Essays on personal development and spiritualism"),"Kamer Yayınları"]
              ].map(([title,year,genre,publisher])=><article key={title} className={styles.aboutCopy} style={{padding:16,border:"1px solid rgba(128,128,128,.2)",borderRadius:12}}><span className={styles.bookEdition}>{year}</span><h4>{title}</h4><p>{genre}</p>{publisher&&<small>{publisher}</small>}</article>)}
            </div>
            <h3 style={{marginTop:24}}>{tr("Hazırlanmakta olan eserler","Works in progress")}</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12}}>
              {["Arayışın Yolculuğu","Bir Şifacının Yolu","Bir Şifacının Işığı","Bir Şifacının Aşkı","Bir Şifacının Arayışı"].map(title=><article key={title} className={styles.aboutCopy} style={{padding:16,border:"1px solid rgba(128,128,128,.2)",borderRadius:12}}><span className={styles.bookEdition}>{tr("Hazırlık aşamasında","In preparation")}</span><h4>{title}</h4></article>)}
            </div>
          </div>
          <div className={moreStyles.homeMore}><a href={root+"/kitaplar"}>{tr("Tüm kitaplarım","All books")} <Icon name="arrow" size={17}/></a></div>
        </section>
        <section className={styles.aboutSection} id="hakkinda">
          <div className={styles.sectionHeading}><h2>{tr("Hakkında","About")}</h2></div>
          <div className={styles.about}>
          <div className={styles.aboutPhoto}><img src={profile} alt={tr("Figen Yavuz, suluboya profil portresi","Figen Yavuz, watercolor profile portrait")} loading="lazy" width={831} height={1248}/></div>
          <div className={styles.aboutCopy}><span className={styles.role}>{tr("YAZAR · ŞAİR · YAYINCI","AUTHOR · POET · PUBLISHER")}</span><h2>{author.name}</h2><p>{tr("Figen Yavuz; insanı, hayatı, vicdanı ve hakikati sorgulayan; felsefi düşünceyi, tasavvufi derinliği ve psikolojik gözlemi edebî bir anlatımla buluşturan bir yazar ve şairdir.","Figen Yavuz is an author and poet who explores humanity, life, conscience and truth, bringing philosophical thought, Sufi depth and psychological observation together in literary expression.")}</p><div className={styles.authorPaths}>
            <a href="#kitaplar"><Icon name="book"/><span><strong>{tr("Yazar ve şair","Author and poet")}</strong><small>{tr("Eserler ve seçkiler","Books and selected works")}</small></span><Icon name="chevron" size={16}/></a>
            <a href="/"><Icon name="book"/><span><strong>22 Yayınevi</strong><small>{tr("Kurucu ortak · yayıncılık","Co-founder · publishing")}</small></span><Icon name="chevron" size={16}/></a>
            <a href="#by-fi-collection"><Icon name="compass"/><span><strong>By Fi Collection</strong><small>{tr("Semboller ve sanat","Symbols and art")}</small></span><Icon name="chevron" size={16}/></a>
          </div><a href={contact} className={`${styles.signaturePill} ${styles.signatureGreen}`}><Icon name="mail"/>{tr("İletişime geçin","Get in touch")}</a></div>
          </div>
          <div style={{maxWidth:1000,margin:"32px auto 0",padding:"clamp(20px,4vw,48px)",border:"1px solid #c9bea4",borderRadius:18,background:"linear-gradient(145deg,#faf7ef,#eee9dc)",color:"#244839"}}>
            <div style={{textAlign:"center",marginBottom:24}}><small style={{letterSpacing:3,color:"#92754c"}}>1993 — 2022</small><h2 style={{margin:"10px 0"}}>{tr("Bir Yazarlık Yolculuğu","A literary journey")}</h2><p style={{maxWidth:650,margin:"auto",lineHeight:1.8}}>{tr("Yazın yolculuğum 1993 yılında, henüz on beş yaşındayken başladı. İlk olarak küçük denemeler kaleme aldım; zamanla şiire yöneldim.","My literary journey began in 1993, when I was fifteen. I began with short essays and gradually turned to poetry.")}</p></div>
            <div style={{display:"grid",gap:0,maxWidth:640,margin:"24px auto"}}>
              {[[ "1993",tr("Yazıyla ilk buluşma","First steps in writing")],["1998","Suskunluğun Parçası"],["2016","Figan Ay'ın 22'siydi"],["2021","Bir Şifacının Kalp İzi"],["2022","Bir Şifacının Parmak İzi"]].map(([year,title])=><div key={year} style={{display:"grid",gridTemplateColumns:"76px 1fr",alignItems:"center",minHeight:60}}><strong style={{fontFamily:"Georgia,serif",fontSize:25,color:"#92754c"}}>{year}</strong><div style={{borderInlineStart:"1px solid #b6a47e",padding:"16px 20px",fontWeight:500}}>{title}</div></div>)}
            </div>
            <blockquote style={{margin:"24px auto",padding:"24px",background:"#e7e2d3",borderRadius:12,textAlign:"center",fontFamily:"Georgia,serif",fontSize:"clamp(18px,2vw,24px)",lineHeight:1.6}}>{tr("Edebiyatımda kelimeler yalnızca anlatmak için değil; düşündürmek, hissettirmek ve insanın içinde iz bırakmak için vardır.","In my literature, words exist not merely to tell, but to provoke thought, evoke feeling and leave a mark within a person.")}<footer style={{fontSize:14,marginTop:12,color:"#92754c"}}>Figen Yavuz</footer></blockquote>
            <h2 style={{textAlign:"center",margin:"30px 0 20px"}}>{tr("Eğitim ve Yetkinlikler","Education and skills")}</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:12}}>
            {[
              [tr("Akademik eğitim","Academic education"),tr("İşletme, Çevre Düzenleme ve Kontrol, devam eden Sosyoloji eğitimi.","Business administration, environmental planning and control, ongoing sociology studies.")],
              [tr("Ruhsal araştırmalar","Spiritual studies"),tr("Ergün Arıkdal Ruhsal Araştırmalar ve dört yıllık ruhçuluk eğitimi.","Four years of spiritualist studies.")],
              [tr("Mesleki eğitimler","Professional training"),tr("Üç yıldız dalıcılık, Pilates eğitmenliği ve görsel dizayn.","Three-star diving, Pilates instruction and visual design.")],
              [tr("Spiritüel çalışmalar","Spiritual studies"),tr("Reiki, bioenerji, sembolizm ve metafizik üzerine kişisel araştırmalar.","Personal studies in Reiki, bioenergy, symbolism and metaphysics.")],
              [tr("Sanatsal yetkinlikler","Artistic skills"),tr("Resim, mandala ve sembol sanatı.","Painting, mandala and symbol art.")]
            ].map(([title,description])=><article key={title} style={{padding:20,border:"1px solid #c9bea4",borderRadius:12,background:"#faf7ef"}}><Icon name="compass" size={24}/><h3 style={{margin:"10px 0",fontSize:18}}>{title}</h3><p style={{lineHeight:1.6,margin:0}}>{description}</p></article>)}
            </div>
            <div style={{marginTop:24,padding:24,borderRadius:12,background:"#244839",color:"#f5efe1",textAlign:"center"}}><h3 style={{fontFamily:"Georgia,serif",fontSize:28,margin:0}}>22 Yayınevi</h3><p>{tr("Kurucu ortak · Yayıncı","Co-founder · Publisher")}</p><a href="/" style={{color:"#e7d5ae",display:"inline-flex",gap:8,alignItems:"center"}}>{tr("Yayınevini keşfedin","Explore the publisher")} <Icon name="arrow" size={17}/></a></div>
          </div><div className={moreStyles.homeMore}><a href={root+"/hakkinda"}>{tr("Yazarı daha yakından tanıyın","About the author (Turkish)")} <Icon name="arrow" size={17}/></a></div>
        </section>
        <section className={styles.gallerySection} id="galeri">
          <div className={styles.sectionHeading}><h2>{tr("Sanatsal Çalışmalarım","My artistic works")}</h2></div>
          <p>{tr("Benim için sanat, içsel yolculuğumun sessiz dili ve kelimelerin yetmediği yerde konuşan bir alandır.","For me, art is the silent language of my inner journey, speaking where words are insufficient.")}</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12,marginBottom:24}}>
            {[
              [tr("Resimlerim","Paintings"),tr("Tuval çalışmaları ve farklı tekniklerle üretilen özgün resimler.","Original paintings on canvas and in other media.")],
              [tr("Mandala Çalışmalarım","Mandala art"),tr("El çizimi mandalalar, geometrik desenler ve renkli tasarımlar.","Hand-drawn mandalas, geometric patterns and colourful designs.")],
              [tr("Sembolik Çalışmalarım","Symbolic art"),tr("Özgün semboller ve semboller aracılığıyla anlam arayışı.","Original symbols and the search for meaning through symbolism.")],
              [tr("Diğer Yaratıcı Projelerim","Other creative projects"),tr("Edebiyat ve görsel sanatla kesişen yaratıcı fikirler.","Creative ideas at the intersection of literature and visual art.")]
            ].map(([title,description])=><article key={title} className={styles.aboutCopy} style={{padding:16,border:"1px solid rgba(128,128,128,.2)",borderRadius:12}}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
          <div className={styles.aboutCopy} style={{marginBottom:24}}><h3>By Fi Collection</h3><p>{tr("Sembol sanatından doğan, kendi kimliğiyle sunulan özel koleksiyon.","A dedicated collection rooted in symbolic art, presented with its own identity.")}</p><a className={styles.detailTextLink} href="#by-fi-collection">{tr("Koleksiyonu keşfet","Explore the collection")} <Icon name="arrow" size={17}/></a></div>
          <div className={styles.sectionHeading}><h2>{tr("Çizimler ve Portreler","Artwork and portraits")}</h2></div>
          <div className={styles.galleryTabs} aria-label={tr("Galeri kategorileri","Gallery categories")}>
            {([{key:"all",label:tr("Tümü","All")},{key:"portraits",label:tr("Portreler","Portraits")},{key:"symbols",label:tr("Koleksiyon","Collection")},{key:"literature",label:tr("Kitaplar ve edebiyat","Books & literature")}] as const).map(filter=><button key={filter.key} type="button" aria-pressed={galleryFilter===filter.key} onClick={()=>setGalleryFilter(filter.key)}>{filter.label}</button>)}
          </div>
          <p className={styles.gallerySummary} aria-live="polite">{filteredGallery.length} {tr("görsel","images")}</p><div className={styles.signatureGallery} data-count={filteredGallery.length}>{filteredGallery.map(item=><button className={styles.galleryItem} data-wide={item.src===symbol ? "true" : "false"} data-portrait={item.category==="portraits" ? "true" : "false"} data-cover={author.books.some(b=>b.cover===item.src) ? "true" : "false"} key={item.src} type="button" onClick={()=>openImage(item.src)} aria-label={tr("Görseli büyüt: ","Enlarge image: ")+item.title}><span className={styles.galleryVisual}><img src={item.src} alt={item.title} loading="lazy"/><span className={styles.galleryExpand}><Icon name="gallery" size={18}/></span></span><span className={styles.galleryCaption}>{item.title}</span></button>)}</div>
          <div className={moreStyles.homeMore}><a href={root+"/galeri"}>{tr("Galeriye göz at","Explore the gallery")} <Icon name="arrow" size={17}/></a></div>
        </section>
        <section className={styles.signatureWriting} id="calismalar">
          <div className={styles.sectionHeading}><h2>{tr("Şiirlerim","My poetry")}</h2></div>
          <article className={styles.aboutCopy} id="siirlerim" style={{padding:20,border:"1px solid rgba(128,128,128,.2)",borderRadius:12,marginBottom:24}}>
            <p>{tr("İlk dönem şiirlerimde yalnızlık, özlem, sevda, aşk, insan ilişkileri ve hayata dair sorgulamalar ön plandaydı.","My early poems explored loneliness, longing, love, human relationships and questions about life.")}</p>
            <h3>{tr("19 yaşımda kaleme aldığım bir şiirden","From a poem I wrote at nineteen")}</h3>
            <blockquote lang="tr" style={{margin:"16px 0",paddingInlineStart:16,borderInlineStart:"2px solid currentColor",fontStyle:"italic"}}>Sevdam, sevdam öyle bir sevda oldu ki sana taştan bile çiçek olup açtı. Sabır taşım, omuzlarım çatır çatır kırıldı ama yılmadı. Düşüp yerlere yüzüme gözüme sürdüm çakılları yine de vazgeçmedim bırakmadım sevdanı.</blockquote>
            <p><small>Figen Yavuz</small></p>
            <a className={styles.detailTextLink} href="#kitaplar">{tr("Şiir kitaplarımı keşfedin","Explore my poetry books")} <Icon name="arrow" size={17}/></a>
          </article>
          <div className={styles.sectionHeading}><h2>{tr("Yazarın Defteri","The author’s journal")}</h2></div>
          <p>{tr("Edebî ve düşünsel yazılar, denemeler ve kitaplardan seçkiler. İnsan, hayat, vicdan ve hakikat üzerine bir düşünce alanı.","Literary reflections, essays and excerpts from books. A space for exploring humanity, life, conscience and truth.")}</p>
          <div className={styles.writingGrid}>
            {book && <article className={styles.editorialCard}><img src={book.cover||bookWorld} alt="" loading="lazy"/><div><span className={styles.eyebrow}>{tr("KİTAPTAN SEÇKİ","FROM THE BOOK")}</span><h3>{tr("Arayışın Yolculuğu","The journey of seeking")}</h3><p>{book.title} · {tr("İlk bölüm","First chapter")}</p><a href="/yazarlar/figen-yavuz/yazilar/arayisin-yolculugu">{tr("Seçkiyi oku","Read the Turkish excerpt")} <Icon name="arrow" size={17}/></a></div></article>}
            <article className={styles.editorialCard}><img src={pinhan} alt="" loading="lazy"/><div><span className={styles.eyebrow}>{tr("SEMBOLLER VE SANAT","SYMBOLS AND ART")}</span><h3>PİNHAN</h3><p>{tr("Sembolün anlamı ve koleksiyonun hikâyesi.","The meaning of the symbol and the collection’s story.")}</p><a href="/yazarlar/figen-yavuz/yazilar/pinhan">{tr("Hikâyeyi keşfet","Read the Turkish story")} <Icon name="arrow" size={17}/></a></div></article>
            <article className={styles.editorialCard}><img src={front} alt="" loading="lazy"/><div><span className={styles.eyebrow}>{tr("YAZARIN DÜNYASI","THE AUTHOR’S WORLD")}</span><h3>{tr("Yazmak ve yayımlamak","Writing and publishing")}</h3><p>{tr("Figen Yavuz ve 22 Yayınevi.","Figen Yavuz and 22 Publishing.")}</p><a href="/yazarlar/figen-yavuz/yazilar/yazmak-ve-yayimlamak">{tr("Dosyayı oku","Read in Turkish")} <Icon name="arrow" size={17}/></a></div></article>
          </div>
          {author.articles.filter(a=>a.href!=="#").map(a=><p key={a.href}><a href={a.href}>{a.title} →</a></p>)}{author.events.map(e=><p key={e.title}>{e.title} · {e.date}</p>)}
          <div className={moreStyles.homeMore}><a href={root+"/yazilar"}>{tr("Tüm yazılar","All writing (Turkish)")} <Icon name="arrow" size={17}/></a></div>
          <section className={styles.writingNewsletter} id="bulten" aria-labelledby="fy-news-title"><div><Icon name="mail" size={25}/><h3 id="fy-news-title">{tr("Figen Yavuz’dan Mektuplar","Letters from Figen Yavuz")}</h3><p>{tr("Yeni yazılar, kitaplar ve sanata dair duyurular e-posta kutunuzda.","New writing, books and art announcements in your inbox.")}</p></div><NewsletterForm compact english={en}/></section>
        </section>
      </div>
      <AuthorFooter home english={en} reader={book?.readerUrl} audio={book?.audioUrl}/>
      <dialog ref={productDialog} className={styles.pinhanProductDialog} aria-labelledby="pinhan-product-title" onCancel={e=>{e.preventDefault();setPieceKey(null)}} onClick={e=>{if(e.target===e.currentTarget)setPieceKey(null)}}>
        {selectedPiece && <div className={styles.pinhanProductCard}>
          <button type="button" autoFocus className={styles.pinhanProductClose} aria-label={tr("Kapat","Close")} onClick={()=>setPieceKey(null)}><Icon name="close" size={22}/></button>
          <div className={`${styles.pinhanProductPhoto} ${selectedPiece.photo}`} role="img" aria-label={selectedPiece.name}/>
          <div className={styles.pinhanProductCopy}>
            <div className={styles.pinhanBrand}><span/><div>by fi<small>COLLECTION</small></div><span/></div>
            <h2 id="pinhan-product-title">{selectedPiece.name}</h2>
            <p>{selectedPiece.description}</p>
            <div className={styles.pieceInfo}><strong>{tr("Ürün hakkında bilgi","Product enquiries")}</strong><p>{selectedPiece.key==="art" ? tr("Ölçü, çerçeve ve sunum seçenekleri hakkında bilgi alabilirsiniz.","Ask about dimensions, framing and display options.") : selectedPiece.key==="jewelry" ? tr("Malzeme, ölçü, zincir ve sunum seçenekleri hakkında bilgi alabilirsiniz.","Ask about material, sizing, chain and packaging options.") : tr("Kitapçığın içeriği ve koleksiyonla birlikte sunumu hakkında bilgi alabilirsiniz.","Ask about the booklet's content and presentation with the collection.")}</p></div>
            <a className={`${styles.signaturePill} ${styles.signatureGreen}`} href={pieceInquiry(selectedPiece.name)}><Icon name="mail" size={20}/>{tr("Bilgi al","Enquire")}<Icon name="arrow" size={19}/></a>
          </div>
        </div>}
      </dialog>
      <dialog ref={dialogRef} className={styles.lightbox} aria-label={tr("Görsel önizleme","Image preview")} onCancel={e=>{e.preventDefault();setLightbox(null)}} onClick={e=>{if(e.target===e.currentTarget)setLightbox(null)}} onKeyDown={e=>{if(e.key==="ArrowRight")changeImage(1);if(e.key==="ArrowLeft")changeImage(-1)}}>
        {lightbox && <><button className={styles.lightboxClose} autoFocus aria-label={tr("Kapat","Close")} onClick={()=>setLightbox(null)}><Icon name="close" size={28}/></button><figure onTouchStart={e=>{swipe.current=e.touches[0].clientX}} onTouchEnd={e=>{const start=swipe.current;swipe.current=null;if(start!==null&&Math.abs(e.changedTouches[0].clientX-start)>55)changeImage(e.changedTouches[0].clientX<start?1:-1)}}><img src={lightbox} alt={previewGallery.find(item=>item.src===lightbox)?.title || tr("Seçili görsel","Selected image")}/><figcaption>{previewGallery.find(item=>item.src===lightbox)?.title}</figcaption></figure>{previewGallery.length > 1 && <div className={styles.lightboxControls}><button type="button" aria-label={tr("Önceki görsel","Previous image")} onClick={()=>changeImage(-1)}>‹</button><span className={styles.imageCount}>{previewGallery.findIndex(item=>item.src===lightbox)+1} / {previewGallery.length}</span><button type="button" aria-label={tr("Sonraki görsel","Next image")} onClick={()=>changeImage(1)}>›</button></div>}</>}
      </dialog>
    </main>
  );
}


