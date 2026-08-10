import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart";

export const metadata: Metadata = {
  title: "APG Cacao Févier | L’excellence du cacao ivoirien",
  description: "APG Cacao Févier valorise un cacao ivoirien d’exception, cultivé avec exigence et transformé avec respect.",
  keywords: ["cacao ivoirien", "chocolat premium", "Côte d’Ivoire", "cacao durable", "APG Cacao Févier"],
  openGraph: { title: "APG Cacao Févier", description: "De la terre à l’excellence.", type: "website", locale: "fr_FR" },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><CartProvider>{children}</CartProvider></body></html>;
}
