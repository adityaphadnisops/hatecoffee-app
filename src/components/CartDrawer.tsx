import { AnimatePresence,motion } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function CartDrawer({open,onClose}:{open:boolean,onClose:()=>void}){
  const {cart,total,updateQuantity,removeFromCart,clearCart}=useStore();
  return <AnimatePresence>{open&&<><motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}/>
    <motion.aside className="cart-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}>
      <div className="cart-head"><div><p className="eyebrow">YOUR BAG</p><h2>Good choice.</h2></div><button onClick={onClose}><X/></button></div>
      {cart.length===0?<div className="empty-cart"><div className="empty-cup">☕</div><h3>Your bag is empty.</h3><p>There is always room for better coffee.</p></div>:
      <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}>
        <div className="mini-art" style={{background:item.accent}}/>
        <div className="cart-info"><h4>{item.name}</h4><span>₹{item.price}</span><div className="qty"><button onClick={()=>updateQuantity(item.id,item.quantity-1)}><Minus size={13}/></button><b>{item.quantity}</b><button onClick={()=>updateQuantity(item.id,item.quantity+1)}><Plus size={13}/></button></div></div>
        <button className="trash" onClick={()=>removeFromCart(item.id)}><Trash2 size={16}/></button>
      </div>)}</div>
      <div className="cart-bottom"><div className="total-row"><span>Subtotal</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><button className="checkout">CHECKOUT <span>→</span></button><button className="clear" onClick={clearCart}>Clear bag</button></div></>}
    </motion.aside></>}</AnimatePresence>
}