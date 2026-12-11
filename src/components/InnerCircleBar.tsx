import { communityContent, signupCopy } from "@/data/content";
import JoinButton from "./JoinButton";

export default function InnerCircleBar() {
  const wa = communityContent.whatsapp.inviteUrl;
  return (
    <section className="w-full bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <p className="font-display text-4xl md:text-5xl">
            {signupCopy.bar.heading} <em className="text-accent-soft">{signupCopy.bar.headingAccent}</em>
          </p>
          <p className="mt-2 max-w-lg text-paper/80">{signupCopy.bar.body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <JoinButton placement="bar">Get on the list</JoinButton>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-paper/60 px-6 py-3 font-medium hover:bg-paper hover:text-ink transition-colors"
            >
              Follow on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
