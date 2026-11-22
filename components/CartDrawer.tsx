'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {ArrowRight,Minus,Plus,ShoppingBag,X} from 'lucide-react';
import {money,products} from '@/lib/products';
import {useStore} from './StoreProvider';
export default function CartDrawer(){
 const {cart,subtotal,count,drawerOpen,closeDrawer,setQty,remove}=useStore();
 useEffect(()=>{if(!drawerOpen)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')closeDrawer()};window.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[drawerOpen,closeDrawer]);
 return <AnimatePresence>{drawerOpen&&<>
  <motion.button className="cart-drawer-backdrop" aria-label="Close cart" onClick={closeDrawer} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} />
  <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'tween',duration:.32,ease:[.22,.61,.36,1]}}>
   <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <span>({count})</span></h2></div><button className="drawer-close" onClick={closeDrawer} aria-label="Close cart"><X/></button></div>
   {cart.length===0?<div className="drawer-empty"><ShoppingBag size={28}/><p>Your bag is currently empty.</p><button className="dark-cta" onClick={closeDrawer}>EXPLORE THE COLLECTION</button></div>:<>
    <div className="drawer-lines">{cart.map(line=>{const p=products.find(x=>x.id===line.id);if(!p)return null;return <div className="drawer-line" key={line.id+line.size}><Link href={`/product/${p.id}`} onClick={closeDrawer} className="drawer-thumb"><Image src={p.image} alt={p.name} fill sizes="110px"/></Link><div className="drawer-line-copy"><Link href={`/product/${p.id}`} onClick={closeDrawer}>{p.name}</Link><span>{p.color} · Size {line.size}</span><strong>{money(p.price)}</strong><div className="drawer-qty"><button onClick={()=>line.qty===1?remove(line.id,line.size):setQty(line.id,line.size,line.qty-1)} aria-label="Decrease quantity"><Minus size={11}/></button><span>{line.qty}</span><button onClick={()=>setQty(line.id,line.size,line.qty+1)} aria-label="Increase quantity"><Plus size={11}/></button><button className="drawer-remove" onClick={()=>remove(line.id,line.size)}>REMOVE</button></div></div></div>})}</div>
    <div className="drawer-bottom"><div className="drawer-shipping"><span>Delivery</span><span>{subtotal>=5000?'Complimentary':'Calculated at checkout'}</span></div><div className="drawer-subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Taxes and delivery calculated at checkout.</p><Link href="/cart" className="drawer-checkout" onClick={closeDrawer}>VIEW BAG & CHECK OUT <ArrowRight size={15}/></Link><button className="drawer-continue" onClick={closeDrawer}>CONTINUE SHOPPING</button></div>
   </>}
  </motion.aside>
 </>}</AnimatePresence>
}
