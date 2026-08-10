"use client";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
  const [open,setOpen]=useState(false); const [dark,setDark]=useState(false);
  useEffect(()=>{const fn=()=>setDark(scrollY>innerHeight*.72);fn();addEventListener("scroll",fn);return()=>removeEventListener("scroll",fn)},[]);
  return <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${dark||open?"bg-white text-black":"text-white"}`}>
    <div className="relative flex h-[74px] items-center justify-between px-5 md:h-[88px] md:px-9">
      <div className="flex items-center gap-6"><button onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X size={20}/>:<Menu size={20}/>}</button><span className="hidden text-[10px] uppercase tracking-[.18em] md:block">Côte d’Ivoire</span></div>
      <a href="#accueil" className="absolute left-1/2 -translate-x-1/2 text-center"><strong className="block text-xl tracking-[.28em] md:text-2xl">APG</strong><span className="block text-[7px] uppercase tracking-[.38em]">Cacao Févier</span></a>
      <div className="flex items-center gap-5"><Search size={18}/><a href="#contact"><ShoppingBag size={18}/></a></div>
    </div>
    {open&&<div className="grid min-h-[calc(100vh-74px)] border-t border-black/10 bg-white px-6 py-12 md:grid-cols-2 md:px-16"><nav className="flex flex-col items-start gap-4">{[["La maison","#maison"],["Le cacao","#origine"],["Notre savoir-faire","#savoir-faire"],["La sélection","#selection"],["Contact","#contact"]].map(([l,h])=><a onClick={()=>setOpen(false)} key={h} href={h} className="font-serif text-4xl uppercase tracking-tight md:text-6xl">{l}</a>)}</nav><div className="mt-auto hidden justify-end text-right text-[10px] uppercase leading-6 tracking-[.15em] md:flex md:flex-col"><p>APG Cacao Févier</p><p>Abidjan, Côte d’Ivoire</p><p>De la terre à l’excellence</p></div></div>}
  </header>
}
