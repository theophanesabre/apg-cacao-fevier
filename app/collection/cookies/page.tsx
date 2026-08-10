import Image from "next/image";
import Link from "next/link";
import { SideMenu } from "@/components/side-menu";
import { AddToCart } from "@/components/cart";
import { cookies } from "@/data/cookies";
export const metadata={title:"Les cookies | APG Cacao Févier"};
export default function CookiesPage(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow"><header className="listing-heading"><div><p className="micro">La collection</p><h1>Les cookies</h1></div><div className="listing-tools"><span>{cookies.length} articles</span></div></header><section className="cookie-square-grid">{cookies.map((cookie,index)=><article className="cookie-product" key={cookie.slug}><Link href={`/collection/cookies/${cookie.slug}`}><div className="cookie-product-image"><Image src={cookie.image} alt={cookie.name} fill className="object-cover" sizes="(min-width:700px) 210px, 50vw"/></div><div className="product-info"><span>0{index+1}</span><div><h3>{cookie.name}</h3><p>{cookie.detail}</p></div><span>Découvrir</span></div></Link><AddToCart slug={`cookie-${cookie.slug}`} name={cookie.name} detail={cookie.detail} label="Choisir ce cookie"/></article>)}</section></div></div></main>}
