import { products as localTablets } from "@/data/products";
import { cookies as localHavreflarn } from "@/data/cookies";

export type ProductCategory="tablettes"|"havreflarn";
export type CatalogProduct={
 slug:string;name:string;detail:string;isNew:boolean;image:string;category:ProductCategory;
 price:number;weightGrams:number;origin:string;notes:string;composition:readonly (readonly [string,string])[];
 label?:string;variantId?:string;
};

const fallbackCatalog:CatalogProduct[]=[
 ...localTablets.map(product=>({...product,image:product.campaign,category:"tablettes" as const,price:7,weightGrams:60})),
 ...localHavreflarn.map(product=>({...product,category:"havreflarn" as const,price:5,weightGrams:110,origin:"Le Havre, France",composition:[] as readonly (readonly [string,string])[]})),
];

const PRODUCT_QUERY=`query Products($first:Int!){products(first:$first){nodes{id handle title description productType tags featuredImage{url altText} priceRange{minVariantPrice{amount currencyCode}} variants(first:1){nodes{id}} origin:metafield(namespace:"apg",key:"origin"){value} notes:metafield(namespace:"apg",key:"notes"){value} weight:metafield(namespace:"apg",key:"weight_grams"){value} composition:metafield(namespace:"apg",key:"composition"){value}}}}`;

type ShopifyNode={handle:string;title:string;description:string;productType:string;tags:string[];featuredImage?:{url:string;altText?:string};priceRange:{minVariantPrice:{amount:string}};variants:{nodes:{id:string}[]};origin?:{value:string};notes?:{value:string};weight?:{value:string};composition?:{value:string}};

function categoryFrom(node:ShopifyNode):ProductCategory|null{
 const value=`${node.productType} ${node.tags.join(" ")}`.toLocaleLowerCase("fr");
 if(value.includes("havreflarn"))return "havreflarn";
 if(value.includes("tablette"))return "tablettes";
 return null;
}

function parseComposition(value?:string):readonly (readonly [string,string])[]{
 if(!value)return [];
 try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed.filter(item=>Array.isArray(item)&&item.length===2):[]}catch{return []}
}

async function fetchShopifyProducts():Promise<CatalogProduct[]|null>{
 const domain=process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//,"").replace(/\/$/,"");
 const token=process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
 if(!domain||!token)return null;
 try{
  const response=await fetch(`https://${domain}/api/2026-04/graphql.json`,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":token},body:JSON.stringify({query:PRODUCT_QUERY,variables:{first:100}}),next:{revalidate:60}});
  if(!response.ok)throw new Error(`Shopify ${response.status}`);
  const payload=await response.json() as {data?:{products?:{nodes:ShopifyNode[]}},errors?:unknown};
  if(payload.errors||!payload.data?.products)return null;
  return payload.data.products.nodes.flatMap(node=>{
   const category=categoryFrom(node);if(!category||!node.featuredImage)return [];
   const fallbackWeight=category==="tablettes"?60:110;
   return [{slug:node.handle,name:node.title,detail:node.description||node.title,isNew:node.tags.some(tag=>tag.toLocaleLowerCase("fr")==="nouveaute"),image:node.featuredImage.url,category,price:Number(node.priceRange.minVariantPrice.amount),weightGrams:Number(node.weight?.value)||fallbackWeight,origin:node.origin?.value||"Le Havre, France",notes:node.notes?.value||node.description||"Création APG Cacao Févier.",composition:parseComposition(node.composition?.value),variantId:node.variants.nodes[0]?.id}];
  });
 }catch(error){console.error("Catalogue Shopify indisponible, catalogue local utilisé.",error);return null}
}

export async function getCatalog(){return (await fetchShopifyProducts())||fallbackCatalog}
export async function getProductsByCategory(category:ProductCategory){return (await getCatalog()).filter(product=>product.category===category)}
export async function getProduct(category:ProductCategory,slug:string){return (await getProductsByCategory(category)).find(product=>product.slug===slug)}
export function formatPrice(price:number){return new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(price)}
export function formatUnitPrice(price:number,weightGrams:number){return `${new Intl.NumberFormat("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}).format(price/(weightGrams/1000))} €/kg`}
