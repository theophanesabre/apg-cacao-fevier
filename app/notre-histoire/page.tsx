import Image from "next/image";
import { SideMenu } from "@/components/side-menu";

export const metadata={
 title:"Notre histoire | APG Cacao Févier",
 description:"Depuis 1890, l’histoire de la maison Au Parrain Généreux et de son savoir-faire chocolatier au Havre.",
};

export default function Page(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><article className="article-flow history-page">
 <figure className="history-image full-page-image"><Image src="/images/boutique-historique-apg.jpeg" alt="La boutique historique Au Parrain Généreux, rue de Paris au Havre" fill priority className="object-cover" sizes="100vw"/><figcaption>Au Parrain Généreux · Le Havre · Archives de la maison</figcaption></figure>
 <header className="history-heading"><p className="micro">Depuis 1890 · Le Havre</p><h1>L’histoire de la maison</h1></header>
 <section className="history-copy"><p className="history-lead">Fondée au Havre en 1890, la maison Au Parrain Généreux s’est imposée comme une adresse incontournable pour les amateurs de chocolats fins et de confiseries de grande qualité.</p><div className="history-columns"><div><h2>Un héritage havrais</h2><p>Parmi les plus anciennes chocolateries de la ville, la maison perpétue depuis plus d’un siècle un savoir-faire artisanal exigeant. Installée depuis 1951 au 123, rue du Maréchal-Joffre, elle poursuit aujourd’hui sa vocation sous la direction de Bertrand Sabre.</p><p>Artisan chocolatier et propriétaire de la maison depuis plus de vingt-cinq ans, Bertrand Sabre veille personnellement à préserver les gestes, la précision et les standards d’excellence qui ont façonné son identité.</p></div><div><h2>Un nouvel élan</h2><p>À cet héritage s’ajoute désormais la gamme APG Cacao Févier, consacrée au bean to bar. Né aux États-Unis, notamment en Californie, puis rendu populaire par une nouvelle génération de chocolatiers à Brooklyn, ce mouvement renouvelle profondément la manière de penser le chocolat.</p><p>Chaque tablette est entièrement fabriquée à partir de la fève. De la sélection des origines à la torréfaction, du broyage au moulage, toutes les étapes sont maîtrisées par la maison afin de révéler le caractère propre de chaque cacao.</p></div></div></section>
 </article></div></main>}
