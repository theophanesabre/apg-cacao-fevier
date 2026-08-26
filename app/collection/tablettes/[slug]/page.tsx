import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SideMenu } from "@/components/side-menu";
import { products } from "@/data/products";
import { AddToCart } from "@/components/cart";

export function generateStaticParams(){return products.map(({slug})=>({slug}))}
export default async function TabletPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(item=>item.slug===slug);if(!product)notFound();return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow product-page"><div className="product-detail-visual" style={{backgroundColor:product.label}}><Image src={product.campaign} alt={`Univers de la ${product.name}`} fill priority className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><section className="product-detail-copy"><p className="micro">Tablette APG</p><h1>{product.name}</h1><p className="product-profile">{product.detail}</p><p className="product-tasting-notes">{product.notes}</p><dl><div><dt>Origine</dt><dd>{product.origin}</dd></div><div><dt>Profil</dt><dd>{product.detail}</dd></div><div><dt>Fabrication</dt><dd>Le Havre, France</dd></div><div><dt>Maison</dt><dd>APG Cacao Févier</dd></div></dl>{product.composition.length>0&&<section className="product-composition" aria-labelledby="composition-title"><h2 id="composition-title">Composition</h2><ul>{product.composition.map(([ingredient,percentage])=><li key={ingredient}><span>{ingredient}</span><strong>{percentage}</strong></li>)}</ul></section>}<AddToCart slug={product.slug} name={product.name} detail={product.detail}/><Link href="/collection/tablettes" className="text-link">Retour aux tablettes</Link></section></div></div></main>}
