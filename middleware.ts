import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function getUser(request: NextRequest): any {
  const user = request.cookies.get("user")?.value;
  return user ? JSON.parse(user) : null;
}

function getUserToken(request: NextRequest): string | null {
  return request.cookies.get("token")?.value || null;
}

function getUserRole(request: NextRequest): string | null {
  return request.cookies.get("role")?.value || null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = getUserToken(request);
  const user = getUser(request);
  const role = getUserRole(request);

  
  const needsAuth =  pathname.startsWith("/admin");

  // Redirect to login if accessing protected route without token
  if (needsAuth && !token) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }
  if (token) {
    if (user?.role === "ADMIN" && !needsAuth) {
      return NextResponse.redirect(new URL("/admin/events", request.nextUrl));
    } else if (user?.role === "USER" && needsAuth) {
      return NextResponse.redirect(new URL("/", request.nextUrl));
    }
  }
  // Redirect logged-in users away from login page
  if (token && pathname ==='/admin') {
    if (user?.role === "ADMIN" && needsAuth) {
      return NextResponse.redirect(new URL("/admin/events", request.nextUrl));
    } else if (user?.role ==='USER') {
      return NextResponse.redirect(new URL("/", request.nextUrl));
    } 
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/dashboard/:path*", "/admin/:path*"], 
};
