"use client";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const groups = [
  { label: "Nouveauté", items: [["Voir les nouveautés", "/nouveautes"]] },
  { label: "La collection", items: [["Tablettes", "/collection/tablettes"], ["Cookies", "/collection/cookies"]] },
  { label: "Bean to bar", items: [["Découvrir le processus", "/bean-to-bar"]] },
  { label: "Notre histoire", items: [["La maison APG", "/notre-histoire"]] },
];

export function SideMenu() {
  const [active, setActive] = useState<number | null>(null);
  const [overFullscreen,setOverFullscreen]=useState(false);
  const [searchOpen,setSearchOpen]=useState(false);
  useEffect(()=>{const update=()=>{const x=innerWidth>=768?280:Math.round(innerWidth/2);const y=Math.round(innerHeight*.45);const element=document.elementFromPoint(x,y);setOverFullscreen(Boolean(element?.closest(".campaign,.full-page-image,.collection-hero,.editorial-page-image")))};update();addEventListener("scroll",update,{passive:true});addEventListener("resize",update);return()=>{removeEventListener("scroll",update);removeEventListener("resize",update)}},[]);
  return <aside className={`side-menu unified-menu menu-fixed menu-visible ${overFullscreen?"over-fullscreen":""}`} aria-label="Navigation principale">
    <Link href="/" className="side-logo" aria-label="Retour à la page d’accueil"><Image src="/images/apg-logo-black.png" alt="APG Cacao Févier" width={1536} height={1024} priority/></Link>
    <nav>{groups.map((group,index)=><div className={`menu-group ${active===index?"is-open":""}`} key={group.label}>
      {group.items.length===1?<Link className="direct-menu-link" href={group.items[0][1]}>{group.label}</Link>:<button type="button" onClick={()=>setActive(active===index?null:index)} aria-expanded={active===index}><span>{group.label}</span></button>}
      {group.items.length>1&&<div className="submenu">{group.items.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div>}
    </div>)}</nav>
    <div className={`menu-search ${searchOpen?"is-open":""}`}><button type="button" onClick={()=>setSearchOpen(!searchOpen)} aria-expanded={searchOpen}><span>Rechercher</span><Search size={11}/></button><form action="/recherche"><input name="q" placeholder="Votre recherche" aria-label="Rechercher sur tout le site" autoComplete="off"/><button type="submit">Valider</button></form></div>
    <div className="side-meta"><span>Chocolatier</span><span>Le Havre · France</span></div>
  </aside>
}
