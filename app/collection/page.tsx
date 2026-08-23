import Image from "next/image";
import Link from "next/link";
import { SideMenu } from "@/components/side-menu";

export const metadata={title:"La collection | APG Cacao Févier",description:"Tablettes et HAVREFLARN APG Cacao Févier."};
export default function CollectionPage(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow"><header className="page-heading"><p className="micro">APG Cacao Févier</p><h1>La collection</h1></header><section className="category-grid"><Link href="/collection/tablettes" className="category-card"><Image src="/images/universe-newspaper.jpg" alt="Les tablettes APG" fill className="object-cover" sizes="50vw"/><span>01</span><h2>Tablettes</h2></Link><Link href="/collection/havreflarn" className="category-card cookie-card"><div className="cookie-shape"/><span>02</span><h2>HAVREFLARN</h2></Link></section></div></div></main>}
