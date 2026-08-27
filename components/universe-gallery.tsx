"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type UniverseImage={src:string;alt:string};

export function UniverseGallery({images}:{images:UniverseImage[]}){
 const [active,setActive]=useState<number|null>(null);
 const closeRef=useRef<HTMLButtonElement>(null);
 const close=()=>setActive(null);
 const previous=()=>setActive(current=>current===null?null:(current-1+images.length)%images.length);
 const next=()=>setActive(current=>current===null?null:(current+1)%images.length);

 useEffect(()=>{
  if(active===null)return;
  const overflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  closeRef.current?.focus();
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==="Escape")close();
   if(event.key==="ArrowLeft")previous();
   if(event.key==="ArrowRight")next();
  };
  document.addEventListener("keydown",onKey);
  return()=>{document.body.style.overflow=overflow;document.removeEventListener("keydown",onKey)};
 },[active]);

 return <>
  <div className="universe-mosaic">{images.map((image,index)=><button type="button" className="universe-tile" key={image.src} onClick={()=>setActive(index)} aria-label={`Agrandir : ${image.alt}`}><Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width:1200px) 16vw, (min-width:768px) 33vw, 50vw"/></button>)}</div>
  {active!==null&&<div className="universe-lightbox" role="dialog" aria-modal="true" aria-label="Visionneuse de l’Univers APG" onClick={close}>
   <button ref={closeRef} type="button" className="universe-lightbox-close" onClick={close} aria-label="Fermer la visionneuse"><X size={26}/></button>
   <button type="button" className="universe-lightbox-prev" onClick={(event)=>{event.stopPropagation();previous()}} aria-label="Photographie précédente"><ChevronLeft size={30}/></button>
   <div className="universe-lightbox-image" onClick={(event)=>event.stopPropagation()}><Image src={images[active].src} alt={images[active].alt} fill priority className="object-contain" sizes="92vw"/></div>
   <button type="button" className="universe-lightbox-next" onClick={(event)=>{event.stopPropagation();next()}} aria-label="Photographie suivante"><ChevronRight size={30}/></button>
   <p>{images[active].alt}</p>
  </div>}
 </>;
}
