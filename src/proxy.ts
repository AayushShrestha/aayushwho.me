import { NextResponse, type NextRequest } from "next/server";
import { CLICK_COOKIE } from "@/lib/click";

// A tracked link from Big Game lands here with ?bg=<click id> (Big Game 0067).
// Keep it in a first-party cookie for 30 days so a signup on any page credits
// that link, then send the visitor to the same URL without it (clean URL to
// share, nothing extra indexed).
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const click = url.searchParams.get("bg");
  url.searchParams.delete("bg");
  const res = NextResponse.redirect(url, 302);
  res.headers.set("Cache-Control", "no-store");
  if (click && UUID.test(click))
    res.cookies.set(CLICK_COOKIE, click, {
      httpOnly: true,
      sameSite: "lax",
      secure: url.protocol === "https:",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });
  return res;
}

export const config = {
  matcher: [{ source: "/((?!api|_next|.*\\..*).*)", has: [{ type: "query", key: "bg" }] }],
};
