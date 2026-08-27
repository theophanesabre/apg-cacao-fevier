import Link from "next/link";
import Image from "next/image";
import type { CatalogProduct } from "@/lib/catalog";
import { formatPrice, formatUnitPrice } from "@/lib/catalog";

export function ProductCard({product,showUnitDetails=true}:{product:CatalogProduct;showUnitDetails?:boolean}){
 return <article className="product-card"><Link href={`/collection/tablettes/${product.slug}`} aria-label={product.name}>
  <div className="tablet-scene campaign-product-card"><Image src={product.image} alt={`Univers de la ${product.name}`} fill className="object-cover" sizes="(min-width:1300px) 20vw, (min-width:768px) 50vw, 100vw"/></div>
  <div className="product-info product-info-simple"><h3>{product.name}</h3><p>{product.detail}{showUnitDetails?` · ${product.weightGrams} g`:""}</p><p className="product-price">{formatPrice(product.price)} {showUnitDetails&&<small>{formatUnitPrice(product.price,product.weightGrams)}</small>}</p>{product.isNew&&<span className="product-new-label">Nouveauté</span>}<span className="product-discover">Découvrir</span></div>
 </Link></article>
}
