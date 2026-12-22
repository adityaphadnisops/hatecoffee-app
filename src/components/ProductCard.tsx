import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Product } from "../data/products";
import { useStore } from "../context/StoreContext";

export default function ProductCard({product,index,onView}:{product:Product,index:number,onView:(p:Product)=>void}){
  const {addToCart}=useStore();
  return <motion.article className="product-card" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{delay:index*.08}}>
    <button className="art-wrap" onClick={()=>onView(product)}>
      <div className="bean-art" style={{["--accent" as string]:product.accent}}><span></span><i></i></div>
      <div className="art-shadow"/>
      <span className="view-pill">QUICK VIEW <ArrowUpRight size={14}/></span>
    </button>
    <div className="product-meta">
      <div><p className="eyebrow">{product.origin} · {product.roast}</p><h3>{product.name}</h3><p className="notes">{product.notes}</p></div>
      <div className="price">₹{product.price}</div>
    </div>
    <button className="add-btn" onClick={()=>addToCart(product)}>Add to bag <span>+</span></button>
  </motion.article>
}