import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SideMenu } from "@/components/side-menu";
import { AddToCart } from "@/components/cart";
import { cookies } from "@/data/cookies";
import { formatPrice, formatUnitPrice, getProduct } from "@/lib/catalog";

export function generateStaticParams(){return cookies.map(cookie=>({slug:cookie.slug}))}

export default async function HavreflarnProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const cookie=await getProduct("havreflarn",slug);
  if(!cookie)notFound();
  return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow product-page"><div className="product-detail-visual"><Image src={cookie.image} alt={cookie.name} fill priority className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><section className="product-detail-copy"><p className="micro">HAVREFLARN APG</p><h1>{cookie.name}</h1><p className="product-profile">{cookie.detail}</p><p className="product-tasting-notes">{cookie.notes}</p><dl><div><dt>Conditionnement</dt><dd>2 HAVREFLARN · {cookie.weightGrams} g</dd></div><div><dt>Collection</dt><dd>HAVREFLARN</dd></div><div><dt>Profil</dt><dd>{cookie.detail}</dd></div><div><dt>Inclus</dt><dd>Un sachet de 2 fèves de cacao et une carte postale de collection APG</dd></div><div><dt>Fabrication</dt><dd>Le Havre, France</dd></div><div><dt>Maison</dt><dd>APG Cacao Févier</dd></div></dl><div className="product-purchase-summary"><strong>{formatPrice(cookie.price)}</strong><span>2 pièces · {cookie.weightGrams} g</span><span>{formatUnitPrice(cookie.price,cookie.weightGrams)}</span></div><AddToCart slug={`cookie-${cookie.slug}`} name={cookie.name} detail={`${cookie.detail} · 2 pièces · ${cookie.weightGrams} g`} label="Choisir cet HAVREFLARN"/><Link href="/collection/havreflarn" className="text-link">Retour aux HAVREFLARN</Link></section></div></div></main>;
}
