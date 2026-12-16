import { clientIp, postToBigGame } from "@/lib/biggame";

const LNBF_KINDS = ["topic", "guest", "story", "friends", "answer"];

/** The Inbox doesn't show `source`, so podcast messages say what they are: "[LNBF guest] Name". */
function lnbfMessage(str: (k: string) => string | undefined): string | null {
  const kind = str("lnbfKind") ?? "";
  const text = str("message")?.trim();
  const about = str("about")?.trim().slice(0, 200); // the guest's name, or the promo's question
  if (!LNBF_KINDS.includes(kind) || !text) return null;
  if ((kind === "guest" || kind === "answer") && !about) return null;
  const title = kind === "friends" ? "We stopped being friends because…" : kind === "guest" || kind === "answer" ? about : "";
  const link = kind === "guest" ? str("link")?.trim().slice(0, 300) : undefined;
  return [`[LNBF ${kind}] ${title}`.trim(), text, link].filter(Boolean).join("\n\n");
}

// Booking requests, heckles and podcast messages → Big Game's Inbox.
export async function POST(request: Request) {
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return Response.json({ error: "Invalid request" }, { status: 400 });
  if (b.website) return Response.json({ ok: true });
  const str = (k: string) => (typeof b[k] === "string" && b[k] ? (b[k] as string) : undefined);
  const kind = str("kind");
  if (kind !== "booking" && kind !== "heckle" && kind !== "question")
    return Response.json({ error: "Invalid request" }, { status: 400 });
  const lnbf = b.topic === "lnbf" ? lnbfMessage(str) : null;
  if (b.topic === "lnbf" && !lnbf) return Response.json({ error: "Invalid request" }, { status: 400 });
  const r = await postToBigGame("inquiries", {
    kind,
    name: str("lnbfKind") === "story" ? undefined : str("name"), // stories are anonymous
    email: str("email"),
    phone: str("phone"),
    organisation: str("organisation"),
    place: str("place"),
    eventDate: str("eventDate"),
    message: lnbf ?? str("message") ?? "",
    source: lnbf ? "aayushwho.me/lnbf" : "aayushwho.me",
    clientIp: clientIp(request),
  });
  if (r.status === 201) return Response.json({ ok: true });
  return Response.json(
    { error: r.status >= 500 ? "Something broke on our side. Try again in a minute." : String(r.body.error ?? "Something went wrong") },
    { status: r.status >= 500 ? 502 : r.status },
  );
}
