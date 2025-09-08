import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function middleware(req: NextRequest) {
  const sessionCookie = getSessionCookie(req);

  const pathname = req.nextUrl.pathname;

  // Auto redirect user to dashboard if they are logged in and they are on the home page.
  // if (pathname === "/home") {
  //   return NextResponse.rewrite(new URL("/", req.url));
  // }

  // if (sessionCookie && pathname === "/") {
  //   return NextResponse.redirect(new URL("/dashboard", req.url));
  // }

  // Auto redirect to dashboard if user is authenticated and on /login, or /register page.
  if (
    sessionCookie &&
    (pathname.startsWith("/login") || pathname.startsWith("/register"))
  ) {
    const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");
    return NextResponse.redirect(new URL(callbackUrl ?? "/dashboard", req.url));
  }

  // If user is not authed and not in these public pages then send them to /login page
  if (
    !sessionCookie &&
    !(
      pathname === "/" ||
      pathname.startsWith("/login") ||
      pathname.startsWith("/register")
    )
  ) {
    const url = new URL("/login", req.url);
    url.searchParams.set("callbackUrl", req.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Read more: https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|js|images|pricing|terms|models|privacy|blog|docs).*)",
  ],
};
