'use client';
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import type {ReactNode} from 'react';
import {products} from '@/lib/products';
type CartLine={id:string;size:string;qty:number};
type Store={cart:CartLine[];wishlist:string[];add:(id:string,size:string)=>void;remove:(id:string,size:string)=>void;setQty:(id:string,size:string,qty:number)=>void;toggleWish:(id:string)=>void;count:number;subtotal:number;drawerOpen:boolean;closeDrawer:()=>void;openDrawer:()=>void};
const C=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){
 const [cart,setCart]=useState<CartLine[]>([]),[wishlist,setWishlist]=useState<string[]>([]),[ready,setReady]=useState(false),[drawerOpen,setDrawerOpen]=useState(false);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem('atelier-cart')||'[]'));setWishlist(JSON.parse(localStorage.getItem('atelier-wishlist')||'[]'));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready){localStorage.setItem('atelier-cart',JSON.stringify(cart));localStorage.setItem('atelier-wishlist',JSON.stringify(wishlist));}},[cart,wishlist,ready]);
 const value=useMemo<Store>(()=>({cart,wishlist,add:(id,size)=>{setCart(old=>{const found=old.find(x=>x.id===id&&x.size===size);return found?old.map(x=>x.id===id&&x.size===size?{...x,qty:x.qty+1}:x):[...old,{id,size,qty:1}]});setDrawerOpen(true)},remove:(id,size)=>setCart(old=>old.filter(x=>!(x.id===id&&x.size===size))),setQty:(id,size,qty)=>setCart(old=>old.map(x=>x.id===id&&x.size===size?{...x,qty:Math.max(1,qty)}:x)),toggleWish:id=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]),count:cart.reduce((a,x)=>a+x.qty,0),subtotal:cart.reduce((a,x)=>{const p=products.find(p=>p.id===x.id);return a+(p?.price||0)*x.qty},0),drawerOpen,closeDrawer:()=>setDrawerOpen(false),openDrawer:()=>setDrawerOpen(true)}),[cart,wishlist,drawerOpen]);
 return <C.Provider value={value}>{children}</C.Provider>
}
export function useStore(){const v=useContext(C);if(!v)throw new Error('StoreProvider missing');return v}
