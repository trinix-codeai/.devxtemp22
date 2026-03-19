import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // RBAC Logic
    if (path.startsWith("/admin") && token?.role !== "admin") {
      return NextResponse.rewrite(new URL("/unauthorized", req.url));
    }

    if (path.startsWith("/executive") && token?.role !== "executive" && token?.role !== "admin") {
      return NextResponse.rewrite(new URL("/unauthorized", req.url));
    }
    
    // Default allow if authenticated
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    },
    pages: {
      signIn: '/login',
    }
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/contacts/:path*",
    "/deals/:path*",
    "/activities/:path*",
    "/reports/:path*",
    "/marketing/:path*",
    "/support/:path*",
    "/admin/:path*",
    "/executive/:path*"
  ]
};
