import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coming Soon | APG Cacao Févier",
  description: "La nouvelle maison APG Cacao Févier ouvre le 01.01.2027.",
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  return (
    <main className="public-coming-soon">
      <Image
        src="/images/tablet-shadow-silhouette.webp"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <Image className="public-coming-soon-logo" src="/images/apg-logo-black.png" alt="APG Cacao Févier" width={190} height={120} priority />
      <div className="public-coming-soon-copy">
        <h1>COMING SOON</h1>
        <p>01.01.2027</p>
      </div>
      <Link className="public-private-access" href="/acces-prive">
        Accès privé
      </Link>
    </main>
  );
}
