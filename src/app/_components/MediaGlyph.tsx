import type { SVGProps, ReactNode } from "react";

type Glyph = "book" | "headphones" | "list" | "bookmark" | "settings" | "chevron" | "clock" | "document" | "home" | "search" | "sun" | "note" | "arrow" | "moon";
export default function MediaGlyph({ name, ...props }: SVGProps<SVGSVGElement> & {name: Glyph}) {
  const paths: Record<Glyph, ReactNode> = {
    book: <><path d="M12 6.5C9.7 4.9 6.7 4.2 3 5v14c3.7-.8 6.7-.1 9 1.5 2.3-1.6 5.3-2.3 9-1.5V5c-3.7-.8-6.7-.1-9 1.5Z"/><path d="M12 6.5v14"/></>,
    headphones: <><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4.5" height="8" rx="2"/><rect x="16.5" y="12" width="4.5" height="8" rx="2"/></>,
    list: <><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r=".8"/><circle cx="4" cy="12" r=".8"/><circle cx="4" cy="18" r=".8"/></>,
    bookmark: <path d="M6.5 4h11v16l-5.5-4-5.5 4z"/>,
    settings: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="var(--glyph-bg, currentColor)" stroke="none"/><circle cx="15" cy="17" r="2.5" fill="var(--glyph-bg, currentColor)" stroke="none"/></>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    document: <><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/></>,
    home: <><path d="m3 11 9-8 9 8M5.5 10v10h13V10M10 20v-6h4v6"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></>,
    note: <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    moon: <path d="M20.8 15.2A9 9 0 0 1 8.8 3.4a9 9 0 1 0 12 11.8Z"/>,
  };
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
