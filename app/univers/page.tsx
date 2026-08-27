import { SideMenu } from "@/components/side-menu";
import { UniverseGallery, type UniverseImage } from "@/components/universe-gallery";

export const metadata={title:"L’Univers | APG Cacao Févier",description:"Photographies de la maison, de ses créations et de son savoir-faire au Havre."};

const images:UniverseImage[]=[
 {src:"/images/universe-newspaper.jpg",alt:"Tablette APG présentée avec un journal et un café"},
 {src:"/images/universe-fridge.jpg",alt:"Scène photographique autour du chocolat noir APG"},
 {src:"/images/campaign-car.jpg",alt:"Deux enfants dans une voiture, univers du chocolat au lait APG"},
 {src:"/images/campaign-ocean.jpg",alt:"Scène en mer de la collection APG"},
 {src:"/images/campaign-spill.jpg",alt:"Café renversé, photographie de campagne APG"},
 {src:"/images/campaign-water.jpg",alt:"Photographie aquatique de la collection APG"},
 {src:"/images/cacao-sacks.webp",alt:"Sacs de fèves de cacao classés par origine"},
 {src:"/images/universe-crates.jpg",alt:"Caisses de la maison et objets de fabrication"},
 {src:"/images/universe-field.jpg",alt:"Paysage et matières premières de l’univers APG"},
 {src:"/images/bean-to-bar-brooklyn.jpg",alt:"Origines contemporaines du mouvement bean to bar"},
 {src:"/images/boutique-historique-apg.jpeg",alt:"Ancienne boutique Au Parrain Généreux au Havre"},
 {src:"/images/archive-apg-rue-de-paris-70-72.jpeg",alt:"Archive de la maison au 70–72 rue de Paris"},
 {src:"/images/archive-apg-rue-de-paris-72.jpeg",alt:"Publicité historique Au Parrain Généreux"},
 {src:"/images/naissance-apg-au-parrain-genereux.jpg",alt:"Naissance d’APG Cacao Févier et Au Parrain Généreux"},
];

export default function UniversePage(){return <main id="top"><div className="site-body collection-shell"><SideMenu/><div className="article-flow universe-page"><header className="universe-page-heading"><p className="micro">APG Cacao Févier</p><h1>L’Univers</h1></header><UniverseGallery images={images}/></div></div></main>}
