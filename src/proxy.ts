import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

//? This function can be marked `async` if using `await` inside
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get("admin-token")?.value;

  //? Fail closed if the secret is missing
  // Fail closed if the secret is missing
  if (!JWT_SECRET) {
    console.error("Credential is not configured");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  //? No token: protect dashboard
  if (!token) {
    //? Failsafe
    if (pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // return NextResponse.redirect(new URL("/login", req.url));

    return NextResponse.next();
  }

  try {
    jwt.verify(token, JWT_SECRET);

    //? Already authenticated: don't show login page
    if (pathname === "/login") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/login", req.url));

    //? Delete redundant saves
    response.cookies.delete("admin-token");

    return response;
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
