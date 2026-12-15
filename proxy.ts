import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const privateRoutes = ["/profile", "/admin"];

export async function proxy(req: NextRequest) {
  const { nextUrl } = req;
  const sessionCookie = getSessionCookie(req);

  const res = NextResponse.next();

  const isLoggedIn = !!sessionCookie;
  const isOnPrivateRoute = privateRoutes.includes(nextUrl.pathname);
  const isOnAuthRoute = nextUrl.pathname.startsWith("/auth");

  if (isOnPrivateRoute && !isLoggedIn)
    return NextResponse.redirect(new URL("/login", req.url));

  if (isOnAuthRoute && isLoggedIn)
    return NextResponse.redirect(new URL("/profile", req.url));

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
