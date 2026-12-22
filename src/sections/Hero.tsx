import { motion } from "framer-motion";
import HeroScene from "../components/3d/Scene";

export default function Hero(){
 return <section className="hero">
   <div className="hero-grid"/>
   <div className="hero-copy"><motion.p className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.25}}>SMALL BATCH · SPECIALTY COFFEE</motion.p>
   <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.8}}>COFFEE<br/><em>WITHOUT</em><br/>THE ORDINARY.</motion.h1>
   <motion.p className="hero-sub" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>Roasted with intent. Crafted for the moments<br/>that deserve to slow down.</motion.p>
   <motion.a href="#coffee" className="hero-cta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.85}}>EXPLORE THE ROASTS <span>↓</span></motion.a></div>
   <div className="hero-3d"><HeroScene/></div>
   <div className="hero-note">SCROLL TO<br/><span>DISCOVER ↓</span></div>
   <div className="hero-stamp">EST.<br/><b>2026</b><br/>PUNE</div>
 </section>
}