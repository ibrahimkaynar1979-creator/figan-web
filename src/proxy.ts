import { NextRequest, NextResponse } from "next/server";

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
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
