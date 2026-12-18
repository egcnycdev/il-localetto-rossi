import { NextResponse, type NextRequest } from "next/server";
import { OPS_COOKIE, verifySession } from "@/lib/ops/session";

// Guards the operator console only. Everything under /ops except the login
// page requires a valid signed session cookie.
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Login page is always reachable.
  if (pathname === "/ops/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(OPS_COOKIE)?.value;
  const session = await verifySession(token);

  if (!session) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/ops/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/ops/:path*"],
};
