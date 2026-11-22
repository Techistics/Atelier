'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ChevronDown, Heart, Minus, Plus, Ruler, ShieldCheck, Truck, X } from 'lucide-react';
import { products, money } from '@/lib/products';
import { useStore } from '@/components/StoreProvider';
import ProductCard from '@/components/ProductCard';
import ProductStage from '@/components/ProductStage';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === id);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [photo, setPhoto] = useState(0);
  const [added, setAdded] = useState(false);
  const [sizeGuide, setSizeGuide] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [openInfo, setOpenInfo] = useState('Details');
  const { add, wishlist, toggleWish } = useStore();

  if (!product) notFound();
  const images = useMemo(() => [product.image, product.image2], [product.image, product.image2]);
  const saved = wishlist.includes(product.id);
  const recommendations = products.filter((item) => item.id !== product.id && item.category === product.category).concat(products.filter((item) => item.id !== product.id && item.category !== product.category)).slice(0, 4);
  const toggleInfo = (name: string) => setOpenInfo((current) => current === name ? '' : name);

  const addToBag = () => {
    if (!size) return;
    for (let i = 0; i < qty; i += 1) add(product.id, size);
    setAdded(true);
  };

  return (
    <main className="product-page product-page-v3">
      <div className="product-breadcrumb"><Link href="/shop"><ArrowLeft size={14} /> BACK TO SHOP</Link><span> / </span><span>{product.category.toUpperCase()}</span></div>
      <div className="detail-layout detail-layout-v3">
        <motion.section className="detail-gallery detail-gallery-v3" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} aria-label="Product images">
          <ProductStage images={images} name={product.name} photo={photo} onPhotoChange={setPhoto} onZoom={() => setZoom(true)} />
          <div className="detail-thumbs detail-thumbs-v3">
            {images.map((image, index) => (
              <button className={photo === index ? 'selected' : ''} onClick={() => setPhoto(index)} key={image} aria-label={`Show image ${index + 1}`} aria-pressed={photo === index}>
                <Image src={image} alt={`${product.name} thumbnail ${index + 1}`} fill sizes="90px" />
              </button>
            ))}
            <p>PRODUCT VIEWS · {images.length}</p>
          </div>
        </motion.section>

        <motion.section className="detail-info detail-info-v3" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08 }}>
          <div className="detail-topline"><span className="eyebrow">FORME STUDIO / {product.category.toUpperCase()}</span>{product.tag && <span className="detail-tag">{product.tag}</span>}</div>
          <h1>{product.name}</h1>
          <div className="detail-price detail-price-v3">{money(product.price)} {product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
          <p className="detail-description detail-description-v3">{product.description}</p>
          <div className="detail-delivery-note"><Truck size={15} /><span>Complimentary delivery on orders over Rs. 5,000</span></div>
          <div className="detail-rule" />

          <div className="option-label"><strong>COLOUR</strong><span>{product.color}</span></div>
          <div className="color-choice"><span className="color-dot color-dot-v3" /><span className="color-choice-name">{product.color}</span><Check size={13} /></div>

          <div className="option-label size-label size-label-v3"><strong>SELECT SIZE <em>*</em></strong><button onClick={() => setSizeGuide(true)}><Ruler size={13} /> SIZE GUIDE</button></div>
          <div className="size-options size-options-v3">
            {product.sizes.map((item) => <button key={item} className={size === item ? 'chosen' : ''} onClick={() => { setSize(item); setAdded(false); }} aria-pressed={size === item}>{item}</button>)}
          </div>
          {!size && <p className="size-hint size-hint-v3">Select a size to enable Add to Bag.</p>}

          <div className="purchase-row purchase-row-v3">
            <div className="qty-control qty-control-v3"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Minus size={13} /></button><span>{qty}</span><button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase quantity"><Plus size={13} /></button></div>
            <button className="add-button add-button-v3" onClick={addToBag} disabled={!size}>{added ? <><Check size={15} /> ADDED TO BAG</> : <>ADD TO BAG <span>{money(product.price * qty)}</span></>}</button>
            <button className={`detail-wish detail-wish-v3 ${saved ? 'is-saved' : ''}`} onClick={() => toggleWish(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart fill={saved ? 'currentColor' : 'none'} /></button>
          </div>
          <AnimatePresence>{added && <motion.p className="success-note success-note-v3" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>Added to your bag. <Link href="/cart">View bag →</Link></motion.p>}</AnimatePresence>
          <div className="detail-assurances"><span><ShieldCheck size={14} /> EASY 7-DAY EXCHANGE</span><span><Truck size={14} /> DELIVERY ACROSS PAKISTAN</span></div>

          <div className="product-accordions">
            {[{ title: 'Details', body: product.description + ' Thoughtfully selected for comfort, versatility and everyday wear.' }, { title: 'Fit & sizing', body: 'Designed for an easy, comfortable fit. Please use the size guide before ordering. If you are between sizes, consider your preferred fit when choosing.' }, { title: 'Delivery & exchange', body: 'Delivery is available across Pakistan. Complimentary delivery applies to orders over Rs. 5,000. Eligible items can be exchanged within 7 days, subject to condition and store policy.' }].map((item) => (
              <div className="product-accordion" key={item.title}>
                <button onClick={() => toggleInfo(item.title)} aria-expanded={openInfo === item.title}><span>{item.title}</span><ChevronDown size={16} className={openInfo === item.title ? 'rotated' : ''} /></button>
                <AnimatePresence initial={false}>{openInfo === item.title && <motion.div className="accordion-content" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{item.body}</p></motion.div>}</AnimatePresence>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <div className="product-bottom-note"><span>01 — CONSIDERED DESIGN</span><p>Fewer pieces. Better choices. Made to move with you.</p><Link href="/shop">DISCOVER MORE <span>↗</span></Link></div>
      <section className="related-products"><div className="section-heading"><div><p className="eyebrow">THE REST OF THE EDIT</p><h2>You may <i>also like.</i></h2></div><Link href="/shop" className="text-link">EXPLORE ALL <span>↗</span></Link></div><div className="product-grid">{recommendations.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>

      <AnimatePresence>
        {sizeGuide && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSizeGuide(false)}>
          <motion.div className="size-guide-modal" role="dialog" aria-modal="true" aria-labelledby="size-guide-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSizeGuide(false)} aria-label="Close size guide"><X size={18} /></button><p className="eyebrow">FIND YOUR FIT</p><h2 id="size-guide-title">Size guide</h2><p className="guide-copy">Use this as a general reference. Measurements are in inches.</p>
            <div className="size-guide-table"><div><strong>SIZE</strong><strong>CHEST</strong><strong>SHOULDER</strong></div>{['S','M','L','XL'].map((label, index) => <div key={label}><span>{label}</span><span>{[38,40,42,44][index]}–{[39,41,43,45][index]}</span><span>{[16.5,17,17.5,18][index]}–{[17,17.5,18,18.5][index]}</span></div>)}</div>
            <p className="guide-disclaimer">Demo measurements for this concept store. Replace with verified garment measurements before launch.</p>
          </motion.div>
        </motion.div>}
        {zoom && <motion.div className="image-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)}><button onClick={() => setZoom(false)} aria-label="Close image"><X size={22} /></button><div onClick={(event) => event.stopPropagation()}><Image src={images[photo]} alt={product.name} fill sizes="95vw" /></div></motion.div>}
      </AnimatePresence>

      <div className="mobile-buy-bar"><div><span>{product.name}</span><strong>{money(product.price)}</strong></div><button onClick={addToBag} disabled={!size}>{added ? 'ADDED' : 'ADD TO BAG'}</button></div>
    </main>
  );
}
