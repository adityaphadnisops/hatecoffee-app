import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import CartDrawer from "./components/CartDrawer";
import QuickView from "./components/QuickView";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Products from "./sections/Products";
import Process from "./sections/Process";
import Roastery from "./sections/Roastery";
import Testimonials from "./sections/Testimonials";
import Newsletter from "./sections/Newsletter";
import { Product } from "./data/products";
import { StoreProvider } from "./context/StoreContext";

export default function App(){
 const [loading,setLoading]=useState(true); const [cart,setCart]=useState(false); const [selected,setSelected]=useState<Product|null>(null);
 setTimeout(()=>setLoading(false),1400);
 return <StoreProvider><AnimatePresence>{loading&&<Loader/>}</AnimatePresence><Navbar onCart={()=>setCart(true)}/><main><Hero/><Intro/><Products onView={setSelected}/><Process/><Roastery/><Testimonials/><Newsletter/></main><Footer/><CartDrawer open={cart} onClose={()=>setCart(false)}/><QuickView product={selected} onClose={()=>setSelected(null)}/></StoreProvider>
}