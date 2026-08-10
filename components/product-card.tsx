import Link from "next/link";
import Image from "next/image";
import type { products } from "@/data/products";
import { AddToCart } from "@/components/cart";

type Product=(typeof products)[number];
export function ProductCard({product,index}:{product:Product;index:number}){
 return <article className="product-card"><Link href={`/collection/tablettes/${product.slug}`} aria-label={product.name}>
  {product.campaign?<div className="tablet-scene campaign-product-card"><Image src={product.campaign} alt={`Univers de la ${product.name}`} fill className="object-cover" sizes="(min-width:1300px) 20vw, (min-width:768px) 50vw, 100vw"/></div>:<div className="tablet-scene" style={{backgroundColor:product.label}}><div className="tablet" style={{backgroundColor:product.color}}><div className="tablet-label" style={{backgroundColor:product.label}}><strong>APG</strong><span>Cacao Févier</span><small>{product.short}</small></div></div></div>}
  <div className="product-info"><span>0{index+1}</span><div><h3>{product.name}</h3><p>{product.detail}</p></div><span>Découvrir</span></div>
 </Link><AddToCart slug={product.slug} name={product.name} detail={product.detail}/></article>
}
