import { clientIp, getSiteFeed, linkFor, postToBigGame } from "@/lib/biggame";

// Early-access list signup → Big Game (same consent and write path as its own signup page).
export async function POST(request: Request) {
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return Response.json({ error: "Invalid request" }, { status: 400 });
  // Honeypot: people never fill this. Pretend it worked.
  if (b.website) return Response.json({ ok: true, referralUrl: null });

  const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string) : undefined);
  if (b.consent !== true)
    return Response.json(
      { error: "Tick the box so we can tell you about shows.", fields: { consent: "Tick the box so we can tell you about shows." } },
      { status: 400 },
    );
  const placement = str("placement") ?? "site";
  const r = await postToBigGame("signups", {
    name: str("name"),
    phone: str("phone") ?? "",
    email: str("email"),
    city: str("city") ?? "",
    otherCountry: str("otherCountry"),
    otherCity: str("otherCity"),
    consent: b.consent === true,
    consentVersion: str("consentVersion") ?? "",
    link: linkFor(placement),
    clientIp: clientIp(request),
  });
  if (r.status === 200 || r.status === 201) {
    const feed = await getSiteFeed();
    const code = r.body.referralCode;
    return Response.json({
      ok: true,
      referralUrl: feed?.org.publicUrl && typeof code === "string" ? `${feed.org.publicUrl}/r/${code}` : null,
    });
  }
  const error =
    r.status === 409
      ? "This form is out of date. Refresh the page and try again."
      : r.status >= 500
        ? "Something broke on our side. Try again in a minute."
        : String(r.body.error ?? "Something went wrong");
  return Response.json({ error, fields: r.body.fields ?? {} }, { status: r.status >= 500 ? 502 : r.status });
}
