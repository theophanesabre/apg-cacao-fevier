import Image from "next/image";
import { SideMenu } from "@/components/side-menu";

export const metadata={
 title:"Bean to bar au Havre | APG Cacao Févier",
 description:"APG Cacao Févier fait vivre le mouvement bean to bar au Havre, de la sélection des fèves à la tablette.",
};

export default function Page(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><article className="article-flow bean-story-page">
 <figure className="bean-story-image full-page-image"><Image src="/images/bean-to-bar-brooklyn.jpg" alt="Brooklyn, aux origines du renouveau bean to bar" fill priority className="object-cover" sizes="100vw"/><figcaption>Brooklyn · Aux sources du mouvement bean to bar</figcaption></figure>
 <header className="bean-story-heading"><p className="micro">De Brooklyn au Havre</p><h1>Le bean to bar à l’échelle du Havre</h1></header>
 <section className="bean-story-copy"><p className="bean-story-lead">Une autre manière de faire du chocolat : partir de la fève, en comprendre l’origine et maîtriser chaque geste jusqu’à la tablette.</p><div className="bean-story-columns"><div><h2>Un mouvement nouveau</h2><p>Le bean to bar s’est développé aux États-Unis dans les années 2000, porté par des artisans souhaitant retrouver une relation directe avec la matière première. De la Californie à Brooklyn, une nouvelle génération de chocolatiers a replacé la fève, son origine et son caractère au centre du métier.</p><p>Les frères Mast ont contribué à rendre cette approche visible à Brooklyn, parmi d’autres artisans du mouvement. À échelle humaine, elle cherche moins l’uniformité que l’expression des terroirs, des récoltes et des variétés de cacao.</p></div><div><h2>Du port à la tablette</h2><p>Au Havre, le récit commence sur les quais. Les fèves arrivent par le port encore brutes, marquées par leur origine, leur récolte et le voyage. À l’atelier, elles sont observées, triées puis torréfiées pour en révéler le caractère.</p><p>Viennent ensuite le concassage, le broyage, le conchage, le tempérage et le moulage. La matière change lentement de texture et de parfum, jusqu’à devenir une tablette APG : un chocolat fabriqué au Havre, de la fève au dernier geste.</p></div></div></section>
 </article></div></main>}
