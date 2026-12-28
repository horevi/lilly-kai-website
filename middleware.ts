import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * ── LAUNCH SWITCH ──
 * true  = every visitor sees the "opening soon" cover page instead of the real site
 * false = the real site is shown as normal
 *
 * To go live on launch day: change this to false, commit, and push.
 * Nothing else needs to change — no pages are deleted or modified.
 */
const COMING_SOON = false;

export function middleware(request: NextRequest) {
  if (!COMING_SOON) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/coming-soon")) {
    return NextResponse.next();
  }

  const headers = new Headers(request.headers);
  headers.set("x-coming-soon", "1");

  return NextResponse.rewrite(new URL("/coming-soon", request.url), {
    request: { headers },
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|coming-soon|.*\\..*).*)"],
};
