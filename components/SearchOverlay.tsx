'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowUpRight,Search,X} from 'lucide-react';
import {products,money} from '@/lib/products';
export default function SearchOverlay({open,onClose}:{open:boolean;onClose:()=>void}){
 const [query,setQuery]=useState('');
 const results=useMemo(()=>{const q=query.trim().toLowerCase();return q?products.filter(p=>`${p.name} ${p.category} ${p.color}`.toLowerCase().includes(q)).slice(0,5):products.slice(0,3)},[query]);
 useEffect(()=>{if(!open)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[open,onClose]);
 if(!open)return null;
 return <div className="search-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="search-panel" role="dialog" aria-modal="true" aria-label="Search products"><div className="search-head"><span className="eyebrow">FIND YOUR FORM</span><button className="icon-btn" onClick={onClose} aria-label="Close search"><X/></button></div><div className="search-input-wrap"><Search size={21}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search shirts, denim, essentials…"/><kbd>ESC</kbd></div><div className="search-results-head"><span>{query?'MATCHING PIECES':'POPULAR RIGHT NOW'}</span><span>{results.length} RESULTS</span></div><div className="search-results">{results.length?results.map(p=><Link href={`/product/${p.id}`} key={p.id} onClick={onClose} className="search-result"><div className="search-result-image"><Image src={p.image} alt={p.name} fill sizes="76px"/></div><div><strong>{p.name}</strong><small>{p.category} · {p.color}</small></div><b>{money(p.price)}</b><ArrowUpRight size={16}/></Link>):<p className="search-empty">No pieces found. Try “shirt” or “denim”.</p>}</div><Link href="/shop" onClick={onClose} className="search-all">VIEW ALL PRODUCTS <ArrowUpRight size={15}/></Link></section></div>
}
