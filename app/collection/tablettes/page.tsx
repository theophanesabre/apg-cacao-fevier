import { SideMenu } from "@/components/side-menu";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export const metadata={title:"Les tablettes | APG Cacao Févier",description:"Découvrez les six tablettes APG Cacao Févier."};
export default function TabletsPage(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow"><header className="listing-heading"><div><p className="micro">La collection</p><h1>Les tablettes</h1></div><div className="listing-tools"><span>6 articles</span><button>Trier par</button><button>Filtres</button></div></header><section className="tablet-square-grid">{products.map((product,index)=><ProductCard key={product.slug} product={product} index={index}/>)}</section></div></div></main>}
