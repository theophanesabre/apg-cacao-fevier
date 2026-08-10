import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SideMenu } from "@/components/side-menu";
import { products } from "@/data/products";
import { AddToCart } from "@/components/cart";

export function generateStaticParams(){return products.map(({slug})=>({slug}))}
export default async function TabletPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(item=>item.slug===slug);if(!product)notFound();return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow product-page"><div className="product-detail-visual" style={{backgroundColor:product.label}}>{product.campaign?<Image src={product.campaign} alt={`Univers de la ${product.name}`} fill priority className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/>:<div className="tablet detail-tablet" style={{backgroundColor:product.color}}><div className="tablet-label" style={{backgroundColor:product.label}}><strong>APG</strong><span>Cacao Févier</span><small>{product.short}</small></div></div>}</div><section className="product-detail-copy"><p className="micro">Tablette APG</p><h1>{product.name}</h1><p className="product-profile">{product.detail}</p><dl><div><dt>Collection</dt><dd>Collection permanente</dd></div><div><dt>Profil</dt><dd>{product.detail}</dd></div><div><dt>Fabrication</dt><dd>Le Havre, France</dd></div><div><dt>Maison</dt><dd>APG Cacao Févier</dd></div></dl><AddToCart slug={product.slug} name={product.name}/><Link href="/collection/tablettes" className="text-link">Retour aux tablettes</Link></section></div></div></main>}
