export type Product = {
  id: string;
  name: string;
  origin: string;
  notes: string;
  roast: string;
  price: number;
  accent: string;
  description: string;
};

export const products: Product[] = [
  { id:"midnight", name:"Midnight Roast", origin:"Colombia", notes:"Dark chocolate · Caramel · Smoke", roast:"Dark", price:799, accent:"#9b5b31", description:"Deep, syrupy and unapologetically bold. Built for late nights and early starts." },
  { id:"bloom", name:"Ethiopian Bloom", origin:"Ethiopia", notes:"Blueberry · Citrus · Cocoa", roast:"Medium", price:899, accent:"#c08b58", description:"A bright single-origin with floral aromatics and a clean, jammy finish." },
  { id:"matter", name:"Dark Matter", origin:"Brazil", notes:"Hazelnut · Molasses · Cocoa", roast:"Medium-Dark", price:849, accent:"#75462b", description:"Velvety body, roasted nuts and a long chocolate finish." },
  { id:"golden", name:"Golden Hour", origin:"Kenya", notes:"Red Berry · Honey · Citrus", roast:"Light", price:949, accent:"#d6a15e", description:"Juicy, vibrant and elegant — made for slow mornings and open windows." }
];