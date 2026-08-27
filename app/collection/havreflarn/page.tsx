import Image from "next/image";
import Link from "next/link";
import { SideMenu } from "@/components/side-menu";
import { formatPrice, formatUnitPrice, getProductsByCategory } from "@/lib/catalog";

export const metadata = {
  title: "HAVREFLARN | APG Cacao Févier",
  description: "Un biscuit à l’avoine venu du Nord, réinterprété au Havre avec le chocolat APG.",
};

export default async function HavreflarnPage() {
  const cookies=await getProductsByCategory("havreflarn");
  return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow havreflarn-page">
    <header className="listing-heading"><div><p className="micro">La collection</p><h1>Les HAVREFLARN</h1></div><div className="listing-tools"><span>{cookies.length} articles</span></div></header>
    <section id="havreflarn-products" className="tablet-square-grid havreflarn-product-grid">{cookies.map((cookie)=><article className="cookie-product" key={cookie.slug}><Link href={`/collection/havreflarn/${cookie.slug}`}><div className="cookie-product-image"><Image src={cookie.image} alt={cookie.name} fill className="object-cover" sizes="(min-width:1024px) 25vw, 50vw"/></div><div className="product-info product-info-simple"><h3>{cookie.name}</h3><p>{cookie.detail} · 2 pièces · {cookie.weightGrams} g</p><p className="product-price">{formatPrice(cookie.price)} <small>{formatUnitPrice(cookie.price,cookie.weightGrams)}</small></p>{cookie.isNew&&<span className="product-new-label">Nouveauté</span>}<span className="product-discover">Découvrir</span></div></Link></article>)}</section>
    <section className="havreflarn-definition" data-header-mode="full-menu">
      <div className="havreflarn-definition-image"><Image src="/images/campaign-spill.jpg" alt="Pause café et Havreflarn APG" fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div>
      <div className="havreflarn-definition-copy"><p className="micro">De la Suède au Havre</p><h2>Qu’est-ce qu’un HAVREFLARN&nbsp;?</h2><p>Le HAVREFLARN est un biscuit croustillant à l’avoine, inspiré des biscuits suédois traditionnellement dégustés pendant la pause café.</p><p>À cette origine nordique, APG associe son chocolat fabriqué au Havre à partir de fèves de cacao. Son nom réunit ainsi le <em>havreflarn</em> suédois et son nouveau port d’attache&nbsp;: Le Havre, ville historiquement liée aux arrivées de café et de cacao.</p><p className="havreflarn-definition-signature">De l’avoine, du café et du chocolat havrais.<br/>De la Suède au Havre.</p></div>
    </section>
  </div></div></main>;
}
