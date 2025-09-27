import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const protectedRoutes = ["/write-a-review"];

export default async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const session = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: true, // Always true for HTTPS
  });

  console.log("👤 Session:", session);

  // Redirect authenticated users away from login page
  if (session && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin));
  }

  // Only protect specific routes that require authentication
  if (protectedRoutes.some((route) => pathname === route)) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/((?!_next|api|static).*)"],
};
