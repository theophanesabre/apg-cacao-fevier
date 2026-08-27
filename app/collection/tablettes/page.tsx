import { SideMenu } from "@/components/side-menu";
import { ProductCard } from "@/components/product-card";
import { getProductsByCategory } from "@/lib/catalog";

export const metadata={title:"Les tablettes | APG Cacao Févier",description:"Découvrez les quatre tablettes APG Cacao Févier."};
export default async function TabletsPage(){const products=await getProductsByCategory("tablettes");return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow"><header className="listing-heading"><div><p className="micro">La collection</p><h1>Les tablettes</h1></div><div className="listing-tools"><span>{products.length} articles</span></div></header><section className="tablet-square-grid">{products.map((product)=><ProductCard key={product.slug} product={product} showUnitDetails={false}/>)}</section></div></div></main>}
