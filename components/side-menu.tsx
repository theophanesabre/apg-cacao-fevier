"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Instagram, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CartButton } from "@/components/cart";

const groups=[
 {label:"Nouveauté",items:[["Voir les nouveautés","/nouveautes"]]},
 {label:"La collection",items:[["Tablettes","/collection/tablettes"],["HAVREFLARN","/collection/havreflarn"]]},
 {label:"La Maison",items:[["La naissance d’APG","/notre-histoire"],["Notre savoir-faire","/bean-to-bar"]]},
] as const;
type HeaderMode="logo-only"|"full-menu";

export function SideMenu(){
 const [active,setActive]=useState<number|null>(null);
 const [mode,setMode]=useState<HeaderMode>("full-menu");
 const [searchOpen,setSearchOpen]=useState(false);
 const [mobileOpen,setMobileOpen]=useState(false);
 const triggerRef=useRef<HTMLButtonElement>(null);
 const closeRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const sections=Array.from(document.querySelectorAll<HTMLElement>("[data-header-mode]"));
  if(!sections.length)return;
  const applyMode=(section:HTMLElement)=>{const next:HeaderMode=section.dataset.headerMode==="logo-only"?"logo-only":"full-menu";setMode(next);window.dispatchEvent(new CustomEvent("apg-header-mode",{detail:next}))};
  const observer=new IntersectionObserver(entries=>{const centered=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(centered)applyMode(centered.target as HTMLElement)},{rootMargin:"-48% 0px -48% 0px",threshold:0});
  sections.forEach(section=>observer.observe(section));
  const initial=sections.find(section=>{const rect=section.getBoundingClientRect();return rect.top<=innerHeight/2&&rect.bottom>=innerHeight/2});if(initial)applyMode(initial);
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!mobileOpen)return;
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";closeRef.current?.focus();
  const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setMobileOpen(false)};addEventListener("keydown",onKey);
  return()=>{document.body.style.overflow=previous;removeEventListener("keydown",onKey);triggerRef.current?.focus()}
 },[mobileOpen]);
 const closeMobile=()=>setMobileOpen(false);
 return <aside className={`side-menu unified-menu mobile-header menu-fixed menu-visible header-${mode} ${mobileOpen?"mobile-open":""}`} aria-label="Navigation principale">
  <Link href="/" className="side-logo mobile-header__logo" aria-label="Retour à la page d’accueil"><Image src="/images/apg-logo-black.png" alt="APG Cacao Févier" width={1536} height={1024} priority/></Link>
  <div className="mobile-header-actions mobile-header__actions">
   <CartButton/>
   <Link href="/recherche" className="mobile-search-link" aria-label="Rechercher sur le site" onClick={closeMobile}><Search size={17}/></Link>
   {mobileOpen
    ?<button ref={closeRef} type="button" className="mobile-menu-close mobile-header__menu" onClick={closeMobile} aria-label="Fermer le menu"><X size={20}/></button>
    :<button ref={triggerRef} type="button" className="mobile-menu-trigger mobile-header__menu" onClick={()=>setMobileOpen(true)} aria-label="Ouvrir le menu" aria-expanded={false} aria-controls="mobile-navigation"><span>Menu</span><Menu size={17}/></button>}
  </div>
  <div id="mobile-navigation" className="navigation-panel" role={mobileOpen?"dialog":undefined} aria-modal={mobileOpen?true:undefined} aria-label="Menu principal">
   <div className="navigation-inner">
    <nav>{groups.map((group,index)=><div className={`menu-group ${active===index?"is-open":""}`} style={{"--menu-index":index} as React.CSSProperties} key={group.label}>
     {group.items.length===1?<Link className="direct-menu-link" href={group.items[0][1]} onClick={closeMobile}>{group.label}</Link>:<><button type="button" onClick={()=>setActive(active===index?null:index)} aria-expanded={active===index} aria-controls={`mobile-submenu-${index}`}><span>{group.label}</span><ChevronDown size={15} aria-hidden="true"/></button><div id={`mobile-submenu-${index}`} className="submenu">{group.items.map(([label,href])=><Link key={label} href={href} onClick={closeMobile}>{label}</Link>)}</div></>}
    </div>)}</nav>
    <div className={`menu-search ${searchOpen?"is-open":""}`} style={{"--menu-index":groups.length} as React.CSSProperties}><button type="button" onClick={()=>setSearchOpen(!searchOpen)} aria-expanded={searchOpen}><span>Rechercher</span><Search size={11}/></button><form action="/recherche"><input name="q" placeholder="Votre recherche" aria-label="Rechercher sur tout le site" autoComplete="off"/><button type="submit">Valider</button></form></div>
    <div className="side-meta"><a href="https://www.instagram.com/apg.cacaofevier" target="_blank" rel="noreferrer" aria-label="APG Cacao Févier sur Instagram"><Instagram size={12}/><span>Instagram</span></a><span>Le Havre · France</span></div>
   </div>
  </div>
 </aside>
}
