import Image from "next/image";

export function TopMenu(){
 return <a href="#top" className="top-hero-logo" aria-label="APG Cacao Févier, accueil"><Image src="/images/apg-logo-black.png" alt="APG Cacao Févier" width={1536} height={1024} priority/></a>
}
