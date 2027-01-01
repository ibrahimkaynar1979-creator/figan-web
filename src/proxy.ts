import { NextRequest, NextResponse } from "next/server";
import {isPersonalHost,personalOrigin,authorRoot,publisherOrigin} from "./app/yazarlar/figen-yavuz/authorSeo";

// Public review deployment only. The existing private editor deployment and
// production branch are deliberately unchanged. Deny administrative routes
// and all non-allowlisted APIs even when Vercel access protection is disabled.
export function proxy(request: NextRequest) {
  let path: string;
  try { path = decodeURIComponent(request.nextUrl.pathname).replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/\/$/, "").toLowerCase() || "/"; }
  catch { return new NextResponse("Not found", { status: 404 }); }
  const method = request.method.toUpperCase();
  const read = method === "GET" || method === "HEAD";
  const deny = () => new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

  if (path === "/panel" || path.startsWith("/panel/") || (path.startsWith("/_next/data/") && /\/panel(?:\/|\.|$)/.test(path))) return deny();

  if (path === "/api" || path.startsWith("/api/")) {
    const contact = path === "/api/yazarlar/figen-yavuz/iletisim";
    const newsletter = path === "/api/yazarlar/figen-yavuz/bulten";
    const audio = /^\/api\/sesli-kitap\/[a-z0-9-]+$/.test(path)
      && !["/api/sesli-kitap/auth", "/api/sesli-kitap/health", "/api/sesli-kitap/upload"].includes(path);
    if ((contact && method === "POST") || (newsletter && (read || method === "POST")) || (audio && read)) return NextResponse.next();
    return deny();
  }

  // No server-action or non-GET writes from this public review deployment.
  if (!read) return deny();
  // Clean author routes are activated only when the domain is verified and configured.
  if(personalOrigin&&isPersonalHost(request.headers.get("host")||"")){
    if(path===authorRoot||path.startsWith(authorRoot+"/")){const u=new URL(request.nextUrl.pathname.slice(authorRoot.length)||"/",personalOrigin);u.search=request.nextUrl.search;return NextResponse.redirect(u,308);}
    if(path==="/"||["hakkinda","kitaplar","siirler","yazilar","galeri","by-fi-collection","iletisim","bulten","en","etkinlikler","basin"].includes(path.split("/")[1])){const u=request.nextUrl.clone();u.pathname=authorRoot+(path==="/"?"":request.nextUrl.pathname);return NextResponse.rewrite(u);}
    if(!path.includes(".")){const u=new URL(request.nextUrl.pathname,publisherOrigin);u.search=request.nextUrl.search;return NextResponse.redirect(u,307);}
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
