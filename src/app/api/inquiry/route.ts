import { clientIp, postToBigGame } from "@/lib/biggame";

// Booking requests, heckles and podcast stories → Big Game's Inbox.
export async function POST(request: Request) {
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return Response.json({ error: "Invalid request" }, { status: 400 });
  if (b.website) return Response.json({ ok: true });
  const str = (k: string) => (typeof b[k] === "string" && b[k] ? (b[k] as string) : undefined);
  const kind = str("kind");
  if (kind !== "booking" && kind !== "heckle" && kind !== "question")
    return Response.json({ error: "Invalid request" }, { status: 400 });
  // The Inbox doesn't show `source`, so podcast stories say what they are in the message.
  const podcast = b.topic === "lnbf";
  const about = str("about")?.slice(0, 200);
  const text = str("message")?.trim() ?? "";
  const message = podcast && text ? `[LNBF]${about ? ` ${about}` : ""}\n\n${text}` : text;
  const r = await postToBigGame("inquiries", {
    kind,
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    organisation: str("organisation"),
    place: str("place"),
    eventDate: str("eventDate"),
    message,
    source: podcast ? "aayushwho.me/lnbf" : "aayushwho.me",
    clientIp: clientIp(request),
  });
  if (r.status === 201) return Response.json({ ok: true });
  return Response.json(
    { error: r.status >= 500 ? "Something broke on our side. Try again in a minute." : String(r.body.error ?? "Something went wrong") },
    { status: r.status >= 500 ? 502 : r.status },
  );
}
