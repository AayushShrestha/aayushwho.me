// Where the visitor is, from Vercel's edge headers (no IP lookup service, nothing stored).
// The homepage stays static and asks for this from the browser.
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const h = request.headers;
  const decode = (v: string | null) => {
    if (!v) return null;
    try {
      return decodeURIComponent(v);
    } catch {
      return v;
    }
  };
  return Response.json(
    { city: decode(h.get("x-vercel-ip-city")), country: h.get("x-vercel-ip-country") },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
