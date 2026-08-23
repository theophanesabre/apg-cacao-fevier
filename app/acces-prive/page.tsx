import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { isComingSoonEnabled } from "@/lib/preview-auth";
import { PrivateAccessForm } from "@/components/private-access-form";

export const metadata: Metadata = {
  title: "Accès privé | APG Cacao Févier",
  robots: { index: false, follow: false },
};

export default async function PrivateAccessPage({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  if (!isComingSoonEnabled()) redirect("/");
  const { erreur } = await searchParams;
  return (
    <main className="private-access-page">
      <div className="private-access-backdrop" aria-hidden="true">
        <Image src="/images/tablet-shadow-silhouette.webp" alt="" fill priority className="object-cover" sizes="100vw" />
        <div className="private-access-backdrop-copy"><span>COMING SOON</span><small>01.01.2027</small></div>
      </div>
      <section className="private-access-card" aria-labelledby="private-access-title">
        <Image className="private-access-logo" src="/images/apg-logo-black.png" alt="APG Cacao Févier" width={180} height={112} priority />
        <h1 id="private-access-title">Accès privé</h1>
        <p className="private-access-intro">Cet espace est réservé à la présentation privée de la maison.</p>
        <PrivateAccessForm error={erreur} />
      </section>
    </main>
  );
}
