import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Redirects legacy/explicit "/en" paths canonically to "/" so English has a
 * single canonical URL while "/hi" serves Hindi directly.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    const stripped = pathname.slice(3);
    url.pathname = stripped.length > 0 ? stripped : "/";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/en", "/en/:path*"],
};
