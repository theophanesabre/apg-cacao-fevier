import { SideMenu } from "@/components/side-menu";
import { ArchiveGallery } from "@/components/archive-gallery";

export const metadata={
 title:"Notre histoire | APG Cacao Févier",
 description:"Depuis 1890, l’histoire de la maison Au Parrain Généreux et de son savoir-faire chocolatier au Havre.",
};

const archives = [
 {src:"/images/boutique-historique-apg.jpeg",alt:"La boutique historique Au Parrain Généreux, rue de Paris au Havre",caption:"Au Parrain Généreux · Le Havre · Archives de la maison",width:1583,height:1049},
 {src:"/images/naissance-apg-au-parrain-genereux.jpg",alt:"Les identités APG Cacao Févier et Au Parrain Généreux réunies",caption:"Au Parrain Généreux · La naissance d’APG Cacao Févier",width:1680,height:945},
 {src:"/images/archive-apg-rue-de-paris-72.jpeg",alt:"Ancienne publicité Au Parrain Généreux, 72 rue de Paris au Havre",caption:"Au Parrain Généreux · 72, rue de Paris · Archives de la maison",width:884,height:1536},
 {src:"/images/archive-apg-rue-de-paris-70-72.jpeg",alt:"Ancienne publicité Au Parrain Généreux, 70-72 rue de Paris au Havre",caption:"La maison rue de Paris · Avant son installation rue du Maréchal-Joffre",width:922,height:1536},
];

export default function Page(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><article className="article-flow history-page">
 <ArchiveGallery archives={archives}/>
 <header className="history-heading"><p className="micro">Depuis 1890 · Le Havre</p><h1>L’histoire de la maison</h1></header>
 <section className="history-copy"><p className="history-lead">APG Cacao Févier est né au Havre, dans le prolongement d’une maison familiale où le chocolat se travaille, se transmet et se choisit avec attention depuis plus d’un siècle.</p><div className="history-columns"><div><h2>Notre histoire</h2><p>Fondée en 1890, Au Parrain Généreux compte parmi les plus anciennes chocolateries du Havre. La maison était alors installée rue de Paris, au cœur de la ville, où elle fabriquait dragées, galets, chocolats, caramels et bonbons.</p><p>Après-guerre, la boutique est déplacée au 123, rue du Maréchal-Joffre. Installée à cette adresse depuis 1951, elle garde un lien direct avec Le Havre, ses habitudes et plusieurs générations de clients.</p><p>Depuis plus de vingt-cinq ans, la maison cultive une approche simple : connaître la matière et laisser la qualité parler sans artifice.</p></div><div id="naissance-apg"><h2>La naissance d’APG</h2><p>APG Cacao Févier prolonge cet héritage avec une écriture plus contemporaine. La gamme est née du désir de revenir au cacao lui-même et de maîtriser chaque étape du bean to bar, depuis la sélection de la fève jusqu’à la tablette.</p><p>Le port, la lumière et le caractère du Havre traversent cette identité. APG réunit ainsi la précision artisanale d’Au Parrain Généreux et une recherche autour de la fève, de la matière et du goût.</p></div></div></section>
 <section className="shop-section" aria-labelledby="shop-title"><div className="shop-copy"><p className="micro">La boutique</p><h2 id="shop-title">Au Parrain Généreux x APG Cacaofèvier</h2><address>123, rue du Maréchal-Joffre<br/>Le Havre</address><dl><div><dt>Horaires</dt><dd>Du mardi au samedi : 9 h–12 h et 14 h–19 h<br/>Dimanche et lundi : fermé</dd></div><div><dt>Téléphone</dt><dd><a href="tel:+33666841872">06 66 84 18 72</a></dd></div></dl><p>Boutique familiale au Havre consacrée aux chocolats et confiseries artisanales. Au Parrain Généreux réunit chocolats, confiseries, confitures, calissons, moulages et créations de la maison, ainsi que la gamme APG Cacao Févier.</p><div className="shop-links"><a href="https://www.instagram.com/apg.cacaofevier" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.google.com/maps/search/?api=1&query=123%20rue%20du%20Mar%C3%A9chal-Joffre%20Le%20Havre" target="_blank" rel="noreferrer">Itinéraire</a></div></div></section>
 </article></div></main>}
