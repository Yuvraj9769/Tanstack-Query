import { NextRequest, NextResponse } from "next/server";
import { verifyJwtEdge } from "./lib/jwt-edge";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  console.log("Token middleware: ", token);

  const protectedRoutes = ["/"];

  const isProtectedRoute = protectedRoutes.includes(request.nextUrl.pathname);

  console.log("isProtectedRoute middleware: ", isProtectedRoute);

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!isProtectedRoute && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (token) {
    const decodedTokenData = await verifyJwtEdge(token);
    console.log("decodedTokenData middleware:", decodedTokenData);

    if (!decodedTokenData) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/register", "/login"],
};
