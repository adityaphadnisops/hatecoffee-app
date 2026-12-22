import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products({onView}:{onView:(p:Product)=>void}){
  return <section className="products section" id="coffee">
    <div className="section-head">
      <div><p className="eyebrow">02 · THE COLLECTION</p><h2>FIND YOUR<br/><em>PERFECT ROAST.</em></h2></div>
      <p className="section-desc">Four distinct expressions.<br/>One uncompromising standard.</p>
    </div>
    <div className="product-grid">{products.map((p,i)=><ProductCard key={p.id} product={p} index={i} onView={onView}/>)}</div>
  </section>
}