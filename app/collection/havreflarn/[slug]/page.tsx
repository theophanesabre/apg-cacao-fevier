import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SideMenu } from "@/components/side-menu";
import { AddToCart } from "@/components/cart";
import { cookies } from "@/data/cookies";

export function generateStaticParams(){return cookies.map(cookie=>({slug:cookie.slug}))}

export default async function HavreflarnProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const cookie=cookies.find(item=>item.slug===slug);
  if(!cookie)notFound();
  return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow product-page"><div className="product-detail-visual"><Image src={cookie.image} alt={cookie.name} fill priority className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><section className="product-detail-copy"><p className="micro">HAVREFLARN APG</p><h1>{cookie.name}</h1><p className="product-profile">{cookie.detail}</p><p className="product-tasting-notes">{cookie.notes}</p><dl><div><dt>Collection</dt><dd>HAVREFLARN</dd></div><div><dt>Profil</dt><dd>{cookie.detail}</dd></div><div><dt>Fabrication</dt><dd>Le Havre, France</dd></div><div><dt>Maison</dt><dd>APG Cacao Févier</dd></div></dl><AddToCart slug={`cookie-${cookie.slug}`} name={cookie.name} detail={cookie.detail} label="Choisir cet HAVREFLARN"/><Link href="/collection/havreflarn" className="text-link">Retour aux HAVREFLARN</Link></section></div></div></main>;
}
