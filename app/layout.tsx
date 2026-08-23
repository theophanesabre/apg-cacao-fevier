import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { cookies } from "next/headers";
import { isComingSoonEnabled, PREVIEW_COOKIE_NAME, verifyPreviewSession } from "@/lib/preview-auth";
import { PreviewMode } from "@/components/preview-mode";

export const metadata: Metadata = {
  title: "APG Cacao Févier | L’excellence du cacao ivoirien",
  description: "APG Cacao Févier valorise un cacao ivoirien d’exception, cultivé avec exigence et transformé avec respect.",
  keywords: ["cacao ivoirien", "chocolat premium", "Côte d’Ivoire", "cacao durable", "APG Cacao Févier"],
  openGraph: { title: "APG Cacao Févier", description: "Coming Soon — 01.01.2027", type: "website", locale: "fr_FR", images: [{ url: "/og.png", width: 1536, height: 909, alt: "APG Cacao Févier — Coming Soon" }] },
  twitter: { card: "summary_large_image", title: "APG Cacao Févier", description: "Coming Soon — 01.01.2027", images: ["/og.png"] },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
  robots: isComingSoonEnabled() ? { index: false, follow: false } : { index: true, follow: true },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const comingSoonEnabled = isComingSoonEnabled();
  const previewIsValid = comingSoonEnabled && await verifyPreviewSession(
    cookieStore.get(PREVIEW_COOKIE_NAME)?.value,
    process.env.SITE_PREVIEW_SESSION_SECRET,
  );
  return <html lang="fr"><body><CartProvider showInterface={!comingSoonEnabled || previewIsValid}>{children}</CartProvider>{previewIsValid ? <PreviewMode /> : null}</body></html>;
}
