import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const publicRoutes = ["/login", "/"];

export default async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const session = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  // Allow unauthenticated access to public routes
  if (publicRoutes.some((route) => pathname === route)) {
    if (session && pathname === "/login") {
      return NextResponse.redirect(new URL("/", request.nextUrl.origin));
    }
    return NextResponse.next();
  }

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/((?!_next|api|static).*)"],
};
