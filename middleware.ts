import { NextRequest, NextResponse } from "next/server";
import { isComingSoonEnabled, PREVIEW_COOKIE_NAME, verifyPreviewSession } from "@/lib/preview-auth";

const PUBLIC_ROUTES = new Set([
  "/coming-soon",
  "/acces-prive",
  "/api/preview/login",
  "/api/preview/logout",
  "/robots.txt",
  "/icon.png",
]);

function isPublicAsset(pathname: string) {
  return pathname.startsWith("/_next/") || pathname.startsWith("/images/") || /\.[a-z0-9]+$/i.test(pathname);
}

export async function middleware(request: NextRequest) {
  if (!isComingSoonEnabled()) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (PUBLIC_ROUTES.has(pathname) || isPublicAsset(pathname)) return NextResponse.next();

  const sessionIsValid = await verifyPreviewSession(
    request.cookies.get(PREVIEW_COOKIE_NAME)?.value,
    process.env.SITE_PREVIEW_SESSION_SECRET,
  );

  if (sessionIsValid) return NextResponse.next();

  if (pathname === "/") {
    const destination = request.nextUrl.clone();
    destination.pathname = "/coming-soon";
    return NextResponse.rewrite(destination);
  }

  const destination = request.nextUrl.clone();
  destination.pathname = "/";
  destination.search = "";
  return NextResponse.redirect(destination);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
