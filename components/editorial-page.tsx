import Image from "next/image";
import { SideMenu } from "@/components/side-menu";

export function EditorialPage({eyebrow,title,text,image}:{eyebrow:string;title:string;text:string;image?:string}){return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className={`article-flow editorial-page ${image?"":"editorial-page-text-only"}`}><header className="page-heading"><p className="micro">{eyebrow}</p><h1>{title}</h1><p>{text}</p></header>{image&&<div className="editorial-page-image"><Image src={image} alt={title} fill className="object-cover" sizes="(min-width:768px) calc(100vw - 290px), 100vw"/></div>}</div></div></main>}
