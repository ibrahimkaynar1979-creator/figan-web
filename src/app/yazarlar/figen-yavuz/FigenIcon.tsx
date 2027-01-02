type IconName = "mandala" | "diamond" | "book" | "reader" | "pen" | "compass" | "mail" | "user" | "arrow" | "chevron" | "headphones" | "gallery" | "link" | "menu" | "close" | "play";
export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    mandala: <><circle cx="12" cy="12" r="9"/><path d="M12 3c6 4 6 14 0 18-6-4-6-14 0-18ZM3 12c4-6 14-6 18 0-4 6-14 6-18 0Z"/><circle cx="12" cy="12" r="2"/></>,
    diamond: <><path d="m12 2 9 10-9 10L3 12 12 2Z"/><circle cx="12" cy="12" r="4"/><path d="M12 2v6m0 8v6M3 12h5m8 0h5"/></>,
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

