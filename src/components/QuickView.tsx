import { AnimatePresence,motion } from "framer-motion";
import { X, Plus } from "lucide-react";
import { Product } from "../data/products";
import { useStore } from "../context/StoreContext";

export default function QuickView({product,onClose}:{product:Product|null,onClose:()=>void}){
 const {addToCart}=useStore();
 return <AnimatePresence>{product&&<><motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}/><motion.div className="quickview" initial={{opacity:0,scale:.96,y:20}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.96,y:20}}>
   <button className="close-q" onClick={onClose}><X/></button>
   <div className="q-art"><div className="big-bean" style={{["--accent" as string]:product.accent}}/></div>
   <div className="q-copy"><p className="eyebrow">{product.origin} · {product.roast} ROAST</p><h2>{product.name}</h2><p className="q-notes">{product.notes}</p><p className="q-description">{product.description}</p><div className="q-price">₹{product.price}</div><button className="checkout" onClick={()=>{addToCart(product);onClose()}}>ADD TO BAG <Plus size={17}/></button></div>
 </motion.div></>}</AnimatePresence>
}