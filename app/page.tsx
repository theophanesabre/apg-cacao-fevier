import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SideMenu } from "@/components/side-menu";
import { ProductCard } from "@/components/product-card";
import { AddToCart } from "@/components/cart";
import { products } from "@/data/products";
import { cookies } from "@/data/cookies";
import { ComingSoon } from "@/components/coming-soon";

const moments=[
 {src:"/images/universe-fridge.jpg",alt:"HAVREFLARN au chocolat noir APG",...cookies[0]},
 {src:"/images/campaign-car.jpg",alt:"HAVREFLARN au chocolat au lait APG",...cookies[1]},
];

export default function Home(){return <main id="top"><div className="site-body home-shell"><SideMenu/><div className="article-flow">
 <ComingSoon/>
 <section id="nouveaute" data-header-mode="full-menu" className="home-products"><Reveal className="home-products-head"><a href="/bean-to-bar" className="bean-to-bar-signature">Chocolat bean to bar — de la fève à la tablette</a><h2>Nouveauté</h2><a href="/nouveautes" className="section-discover">Découvrir</a></Reveal><div className="home-products-grid">{products.slice(0,4).map((product,index)=><ProductCard key={product.slug} product={product} index={index}/>)}</div></section>
 <section id="origine" data-header-mode="logo-only" className="full-page-image"><Image src="/images/cacao-sacks.webp" alt="Sacs de fèves de cacao classés par origine" fill className="object-cover" sizes="100vw"/></section>
 <section id="journal" data-header-mode="full-menu" className="lookbook"><Reveal className="lookbook-head"><h2>HAVREFLARN</h2><a href="/collection/havreflarn" className="section-discover">Découvrir</a></Reveal><div className="home-products-grid home-havreflarn-grid">{moments.map((m,i)=><article key={m.src} className="product-card havreflarn-card"><a href={`/collection/havreflarn/${m.slug}`}><div className="tablet-scene campaign-product-card"><Image src={m.src} alt={m.alt} fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><div className="product-info"><span>0{i+1}</span><div><h3>{m.name}</h3><p>{m.detail}</p></div><span>Découvrir</span></div></a><AddToCart slug={`cookie-${m.slug}`} name={m.name} detail={m.detail} label="Choisir cet HAVREFLARN"/></article>)}</div></section>
 <section data-header-mode="logo-only" className="full-page-image"><Image src="/images/universe-newspaper.jpg" alt="Journal et café dans l’univers APG" fill className="object-cover" sizes="100vw"/></section>
 <section id="identite" data-header-mode="full-menu" className="universe"><Reveal className="universe-head"><h2>L’univers</h2><p>Objets, recettes et images de la maison APG.</p></Reveal><div className="universe-gallery"><div className="universe-image universe-main"><Image src="/images/universe-crates.jpg" alt="Archives et objets APG" fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><div className="universe-image"><Image src="/images/universe-field.jpg" alt="Univers extérieur APG" fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div></div><div className="universe-products">{products.map((product,index)=><ProductCard key={product.slug} product={product} index={index}/>)}</div></section>
 </div></div></main>}
