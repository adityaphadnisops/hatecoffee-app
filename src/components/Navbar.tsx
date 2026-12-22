import { motion } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function Navbar({onCart}:{onCart:()=>void}){
  const [open,setOpen]=useState(false);
  const {cart}=useStore();
  const links=[["Coffee","#coffee"],["Process","#process"],["Story","#story"],["Journal","#journal"]];
  const go=(href:string)=>{setOpen(false); document.querySelector(href)?.scrollIntoView({behavior:"smooth"});}
  return <header className="nav">
    <button className="brand" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><span>HATE</span>COFFEE</button>
    <nav className={open?"nav-links open":"nav-links"}>
      {links.map(([label,href])=><button key={label} onClick={()=>go(href)}>{label}</button>)}
      <button className="mobile-shop" onClick={onCart}>Bag ({cart.length})</button>
    </nav>
    <div className="nav-actions">
      <button className="bag" onClick={onCart} aria-label="Open cart"><ShoppingBag size={19}/><span>{cart.reduce((a,b)=>a+b.quantity,0)}</span></button>
      <button className="menu-btn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}