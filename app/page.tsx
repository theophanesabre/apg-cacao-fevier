import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SideMenu } from "@/components/side-menu";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import { ComingSoon } from "@/components/coming-soon";

const moments=[
 {src:"/images/campaign-spill.jpg",alt:"HAVREFLARN café APG",label:"HAVREFLARN café"},
 {src:"/images/campaign-car.jpg",alt:"HAVREFLARN au chocolat noir APG",label:"HAVREFLARN noir"},
 {src:"/images/campaign-water.jpg",alt:"HAVREFLARN au chocolat au lait APG",label:"HAVREFLARN lait"},
 {src:"/images/universe-fridge.jpg",alt:"HAVREFLARN fleur de sel APG",label:"HAVREFLARN fleur de sel"},
];

function FullImage({src,alt,children,light=false,position="center"}:{src:string;alt:string;children:React.ReactNode;light?:boolean;position?:string}){
 return <section data-header-mode="logo-only" className={`campaign ${light?"text-black":"text-white"}`}><Image src={src} alt={alt} fill className="object-cover" style={{objectPosition:position}} sizes="100vw"/><div className={`absolute inset-0 ${light?"bg-white/5":"bg-black/20"}`}/>{children}</section>
}

export default function Home(){return <main id="top"><div className="site-body home-shell"><SideMenu/><div className="article-flow">
 <FullImage src="/images/apg-flag.png" alt="Drapeau de la maison APG Cacao Févier" position="center"><></></FullImage>
 <ComingSoon/>
 <section id="collection" data-header-mode="full-menu" className="home-products"><Reveal className="home-products-head"><h2>La collection</h2><a href="/collection/tablettes" className="section-discover">Découvrir</a></Reveal><div className="home-products-grid">{products.slice(0,4).map((product,index)=><ProductCard key={product.slug} product={product} index={index}/>)}</div></section>
 <section id="origine" data-header-mode="logo-only" className="full-page-image"><Image src="/images/cacao-sacks.webp" alt="Sacs de fèves de cacao classés par origine" fill className="object-cover" sizes="100vw"/></section>
 <section id="journal" data-header-mode="full-menu" className="lookbook"><Reveal className="lookbook-head"><h2>HAVREFLARN</h2><a href="/collection/havreflarn" className="section-discover">Découvrir</a></Reveal><div className="lookbook-grid">{moments.map((m,i)=><article key={m.src} className={`lookbook-item item-${i+1}`}><div className="relative h-full min-h-[48vh]"><Image src={m.src} alt={m.alt} fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><div className="article-caption"><span>Article 0{i+1}</span><h3>{m.label}</h3><a href={`/collection/havreflarn/${["cafe","noir","lait","fleur-de-sel"][i]}`}>Découvrir</a></div></article>)}</div></section>
 <section data-header-mode="logo-only" className="full-page-image"><Image src="/images/universe-newspaper.jpg" alt="Journal et café dans l’univers APG" fill className="object-cover" sizes="100vw"/></section>
 <section id="identite" data-header-mode="full-menu" className="universe"><Reveal className="universe-head"><h2>L’univers</h2><p>Objets, recettes et images de la maison APG.</p></Reveal><div className="universe-gallery"><div className="universe-image universe-main"><Image src="/images/universe-crates.jpg" alt="Archives et objets APG" fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div><div className="universe-image"><Image src="/images/universe-field.jpg" alt="Univers extérieur APG" fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw"/></div></div><div className="universe-products">{[products[4],products[0],products[5],products[1],products[3],products[2]].map((product,index)=><ProductCard key={product.slug} product={product} index={index}/>)}</div></section>
 </div></div></main>}
