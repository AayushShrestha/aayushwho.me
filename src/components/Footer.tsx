import Link from "next/link";
import { socialLinks } from "@/data/content";

export default function Footer() {
  return (
    <footer className="w-full border-t border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-12">
        <span className="font-display text-3xl italic">aayushwho</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <Link href="/#tours" className="hover:text-accent">Shows</Link>
          <Link href="/bits" className="hover:text-accent">Stand-up</Link>
          <Link href="/lnbf" className="hover:text-accent">Podcast</Link>
          {socialLinks.map((s) => (
            <a key={s.platform} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {s.platform}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
