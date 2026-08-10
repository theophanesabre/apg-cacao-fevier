"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { products } from "@/data/products";

type CartItem={slug:string;name:string;detail:string;quantity:number};
type CartContextValue={items:CartItem[];count:number;open:boolean;setOpen:(open:boolean)=>void;add:(item:Omit<CartItem,"quantity">)=>void;remove:(slug:string)=>void;change:(slug:string,amount:number)=>void};
const CartContext=createContext<CartContextValue|null>(null);

export function CartProvider({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 const [open,setOpen]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("apg-cart");if(saved)setItems((JSON.parse(saved) as CartItem[]).map(item=>({...item,detail:products.find(product=>product.slug===item.slug)?.detail||item.detail||"Tablette APG"})))}catch{}},[]);
 useEffect(()=>{localStorage.setItem("apg-cart",JSON.stringify(items))},[items]);
 const value=useMemo<CartContextValue>(()=>({items,count:items.reduce((sum,item)=>sum+item.quantity,0),open,setOpen,
  add:item=>{setItems(current=>{const found=current.find(entry=>entry.slug===item.slug);return found?current.map(entry=>entry.slug===item.slug?{...entry,quantity:entry.quantity+1}:entry):[...current,{...item,quantity:1}]});setOpen(true)},
  remove:slug=>setItems(current=>current.filter(item=>item.slug!==slug)),
  change:(slug,amount)=>setItems(current=>current.map(item=>item.slug===slug?{...item,quantity:item.quantity+amount}:item).filter(item=>item.quantity>0)),
 }),[items,open]);
 return <CartContext.Provider value={value}>{children}<FloatingCartButton/><CartDrawer/></CartContext.Provider>;
}

export function useCart(){const context=useContext(CartContext);if(!context)throw new Error("useCart doit être utilisé dans CartProvider");return context}

export function CartButton(){const {count,setOpen}=useCart();return <button type="button" className="cart-menu-button" onClick={()=>setOpen(true)} aria-label={`Ouvrir le panier, ${count} article${count>1?"s":""}`}><span>Panier</span><span className="cart-count">{count}</span><ShoppingBag size={12}/></button>}

function FloatingCartButton(){const {count,setOpen}=useCart();const [overFullscreen,setOverFullscreen]=useState(false);useEffect(()=>{const update=()=>{const x=Math.round(innerWidth*.72);const y=Math.round(innerHeight*.45);const element=document.elementFromPoint(x,y);setOverFullscreen(Boolean(element?.closest(".campaign,.full-page-image,.collection-hero,.editorial-page-image")))};update();addEventListener("scroll",update,{passive:true});addEventListener("resize",update);return()=>{removeEventListener("scroll",update);removeEventListener("resize",update)}},[]);return <button type="button" className={`floating-cart ${overFullscreen?"is-hidden":""}`} onClick={()=>setOpen(true)} aria-label={`Ouvrir le panier, ${count} article${count>1?"s":""}`}><span>Panier</span><span>{count}</span><ShoppingBag size={13}/></button>}

export function AddToCart({slug,name,detail,label="Choisir cette tablette"}:{slug:string;name:string;detail?:string;label?:string}){const {add}=useCart();const productDetail=detail||products.find(product=>product.slug===slug)?.detail||"Création APG";return <button type="button" className="add-to-cart" onClick={()=>add({slug,name,detail:productDetail})}>{label}</button>}

function CartDrawer(){const {items,count,open,setOpen,change,remove}=useCart();return <><button type="button" aria-label="Fermer le panier" className={`cart-backdrop ${open?"is-open":""}`} onClick={()=>setOpen(false)}/><aside className={`cart-drawer ${open?"is-open":""}`} aria-hidden={!open} aria-label="Panier"><header><div><span className="micro">APG Cacao Févier</span><h2>Panier <small>{count}</small></h2></div><button type="button" onClick={()=>setOpen(false)} aria-label="Fermer"><X size={18}/></button></header>{items.length===0?<div className="cart-empty"><ShoppingBag size={22}/><p>Votre panier est vide.</p></div>:<div className="cart-items">{items.map((item,index)=><article key={item.slug}><span className="cart-index">0{index+1}</span><div><h3>{item.name}</h3><p className="cart-detail">{item.detail||"Tablette APG"}</p><div className="cart-quantity"><button type="button" onClick={()=>change(item.slug,-1)} aria-label="Retirer une unité"><Minus size={11}/></button><span>{item.quantity}</span><button type="button" onClick={()=>change(item.slug,1)} aria-label="Ajouter une unité"><Plus size={11}/></button></div></div><button type="button" className="cart-remove" onClick={()=>remove(item.slug)}>Retirer</button></article>)}</div>}<footer><button type="button" disabled>Paiement bientôt disponible</button><p>La commande sera prochainement sécurisée par Shopify.</p></footer></aside></>}
