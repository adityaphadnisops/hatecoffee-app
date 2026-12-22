import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Product } from "../data/products";

type CartItem = Product & { quantity: number };
type Store = {
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, q: number) => void;
  clearCart: () => void;
  total: number;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("hatecoffee-cart") || "[]"); } catch { return []; }
  });

  useEffect(() => localStorage.setItem("hatecoffee-cart", JSON.stringify(cart)), [cart]);

  const addToCart = (p: Product) => setCart(c => {
    const existing = c.find(x => x.id === p.id);
    return existing ? c.map(x => x.id === p.id ? {...x, quantity:x.quantity+1} : x) : [...c, {...p, quantity:1}];
  });
  const removeFromCart = (id:string) => setCart(c => c.filter(x => x.id !== id));
  const updateQuantity = (id:string, q:number) => setCart(c => q <= 0 ? c.filter(x=>x.id!==id) : c.map(x=>x.id===id ? {...x, quantity:q} : x));
  const clearCart = () => setCart([]);
  const total = useMemo(() => cart.reduce((s,x)=>s+x.price*x.quantity,0), [cart]);

  return <StoreContext.Provider value={{cart,addToCart,removeFromCart,updateQuantity,clearCart,total}}>{children}</StoreContext.Provider>;
}
export function useStore(){ const v=useContext(StoreContext); if(!v) throw new Error("useStore must be inside StoreProvider"); return v; }