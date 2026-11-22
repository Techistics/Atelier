'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MoveRight, Sparkles } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

const slides = [
  {
    kicker: 'THE NEW EVERYDAY — COLLECTION 001',
    title: <>DRESS<br />WITH <i>INTENT.</i></>,
    copy: <>Less noise. Better essentials.<br />A wardrobe that feels like you.</>,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2400&q=90',
    position: 'center 38%',
    label: '01 / THE EVERYDAY EDIT',
  },
  {
    kicker: 'TEXTURE, FORM & FUNCTION — COLLECTION 002',
    title: <>MADE TO<br />MOVE <i>WITH YOU.</i></>,
    copy: <>Easy layers. Thoughtful proportions.<br />Pieces that work harder.</>,
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=2400&q=90',
    position: 'center 42%',
    label: '02 / OFF-DUTY UNIFORM',
  },
  {
    kicker: 'A MORE CONSIDERED ROTATION — COLLECTION 003',
    title: <>OWN YOUR<br /><i>EVERYDAY.</i></>,
    copy: <>Quiet confidence, from the first layer<br />to the final detail.</>,
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=2400&q=90',
    position: 'center 35%',
    label: '03 / CONSIDERED ESSENTIALS',
  },
];

const categories = [
  { name: 'SHIRTS', note: 'The everyday uniform', href: '/shop?category=Shirts', image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=1200&q=90', className: 'category-tile category-tall' },
  { name: 'DENIM', note: 'Made to move with you', href: '/shop?category=Denim', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=90', className: 'category-tile' },
  { name: 'LAYERS', note: 'For the in-between', href: '/shop?category=Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=90', className: 'category-tile' },
];

const benefits = [
  ['01', 'THOUGHTFUL BY DESIGN', 'Considered fits, useful details and pieces made to earn their place.'],
  ['02', 'MADE FOR REAL LIFE', 'Easy-to-wear essentials that move between plans, places and seasons.'],
  ['03', 'LESS, BUT BETTER', 'A focused wardrobe. More ways to wear what you already love.'],
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[activeSlide];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => setActiveSlide((index + slides.length) % slides.length);

  return (
    <main className="home-v3">
      <section className="hero hero-v3" aria-label="Featured campaign" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }}>
        <AnimatePresence mode="wait">
          <motion.div key={activeSlide} className="hero-slide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8 }}>
            <Image src={slide.image} alt="FORME menswear editorial campaign" fill priority={activeSlide === 0} className="hero-img" sizes="100vw" style={{ objectPosition: slide.position }} />
          </motion.div>
        </AnimatePresence>
        <div className="hero-v3-shade" />
        <div className="hero-v3-topline"><span>FORME STUDIO / VOL. 01</span><span>MADE FOR THE EVERYDAY</span></div>
        <AnimatePresence mode="wait">
          <motion.div key={activeSlide} className="hero-content hero-v3-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .55, delay: .12 }}>
            <p>{slide.kicker}</p>
            <h1>{slide.title}</h1>
            <div><p>{slide.copy}</p><Link href="/shop" className="light-cta">DISCOVER THE COLLECTION <MoveRight size={16} /></Link></div>
          </motion.div>
        </AnimatePresence>
        <motion.div className="hero-orbit" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}><span>CONSIDERED</span><Sparkles size={15} strokeWidth={1.2} /><span>BY DESIGN</span></motion.div>
        <div className="hero-v3-controls">
          <span className="hero-slide-label">{slide.label}</span>
          <div className="hero-dots" role="tablist" aria-label="Choose hero slide">
            {slides.map((item, index) => <button key={item.label} type="button" className={index === activeSlide ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Show campaign ${index + 1}`} aria-selected={index === activeSlide}><span /></button>)}
          </div>
          <div className="hero-arrows"><button type="button" onClick={() => goTo(activeSlide - 1)} aria-label="Previous campaign"><ArrowLeft size={17}/></button><button type="button" onClick={() => goTo(activeSlide + 1)} aria-label="Next campaign"><ArrowRight size={17}/></button></div>
        </div>
        <a className="scroll-cue" href="#new-arrivals"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        <span className="hero-index">0{activeSlide + 1} <i>/</i> 0{slides.length}</span>
        <div className={`hero-autoplay-progress ${paused ? 'is-paused' : ''}`} key={`${activeSlide}-${paused}`} />
      </section>

      <div className="ticker" aria-label="FORME considered everyday essentials"><div className="ticker-track">{Array.from({ length: 4 }).map((_, i) => <span key={i}>CONSIDERED ESSENTIALS <b>✳</b> EVERYDAY, REDEFINED <b>✳</b> LESS, BUT BETTER <b>✳</b></span>)}</div></div>

      <motion.section className="intro intro-v2 section-pad" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .7 }}>
        <p className="eyebrow">A QUIETER KIND OF STATEMENT</p><h2>Style is what remains<br />when you <i>take away.</i></h2>
        <p className="intro-copy">Thoughtful fits. Useful details. Pieces that earn their place in your rotation.</p><span className="intro-mark">F.</span>
      </motion.section>

      <section id="new-arrivals" className="section-pad products-section products-v2">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65 }}><div><p className="eyebrow">THE LATEST ROTATION / 001</p><h2>New <i>perspectives.</i></h2></div><Link href="/shop" className="text-link">VIEW ALL PRODUCTS <ArrowUpRight size={16} /></Link></motion.div>
        <div className="product-grid">{products.slice(0, 4).map((p, i) => <motion.div key={p.id} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: i * .08, duration: .6 }}><ProductCard product={p} /></motion.div>)}</div>
      </section>

      <section className="category-showcase section-pad">
        <motion.div className="category-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><div><p className="eyebrow">FIND YOUR FORM</p><h2>Built around<br /><i>your everyday.</i></h2></div><p>Start with the pieces you live in.<br />Make them entirely your own.</p></motion.div>
        <div className="category-grid-v2">{categories.map((category, i) => <motion.div key={category.name} className={category.className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .1 }}><Link href={category.href} className="category-tile-link"><Image src={category.image} alt={`${category.name.toLowerCase()} collection`} fill sizes="(max-width: 700px) 100vw, 33vw" /><span className="category-tile-shade"/><span className="category-tile-copy"><small>{category.note}</small><strong>{category.name}</strong></span><span className="category-tile-arrow"><ArrowUpRight size={18}/></span></Link></motion.div>)}</div>
      </section>

      <section className="editorial-feature">
        <div className="editorial-feature-image"><Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90" alt="FORME seasonal fashion editorial" fill sizes="55vw" /></div>
        <div className="editorial-feature-copy"><p className="eyebrow">THE FORME POINT OF VIEW / 001</p><span className="editorial-side-index">01 — 03</span><h2>Not more.<br /><i>More considered.</i></h2><p>We believe getting dressed should feel simple. So we focus on the things that matter: proportion, comfort, texture and the confidence of knowing it works.</p><Link href="/campaign" className="dark-cta">EXPLORE THE EDIT <ArrowUpRight size={16}/></Link><span className="editorial-watermark">F.</span></div>
      </section>

      <section className="benefits-section section-pad"><div className="benefits-heading"><p className="eyebrow">THE FORME STANDARD</p><h2>Good clothes.<br /><i>Good decisions.</i></h2><p>Every detail has a reason. Every piece has a place.</p></div><div className="benefits-list">{benefits.map(([number, title, copy]) => <div className="benefit-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={19}/></div>)}</div></section>

      <section className="lookbook-section section-pad"><div className="section-heading"><div><p className="eyebrow">A STUDY IN EVERYDAY DRESSING</p><h2>Worn <i>your way.</i></h2></div><Link href="/campaign" className="text-link">VIEW THE EDIT <ArrowUpRight size={16}/></Link></div><div className="lookbook-grid"><Link href="/shop" className="lookbook-card lookbook-large"><Image src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1400&q=90" alt="Everyday menswear styling" fill sizes="(max-width: 700px) 100vw, 50vw"/><span>01 / THE DAILY ROTATION</span></Link><Link href="/collections/denim" className="lookbook-card"><Image src="https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=90" alt="Denim collection detail" fill sizes="(max-width: 700px) 100vw, 25vw"/><span>02 / DENIM, REDEFINED</span></Link><Link href="/collections/layers" className="lookbook-card"><Image src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=90" alt="Outerwear collection detail" fill sizes="(max-width: 700px) 100vw, 25vw"/><span>03 / THE FINAL LAYER</span></Link></div></section>

      <section className="story story-v2 section-pad"><p className="eyebrow">GOOD DESIGN, NO EXPLANATION NEEDED</p><h2>Designed to be worn.<br /><i>Not just seen.</i></h2><p>FORME is a study in everyday dressing: fewer distractions, better essentials and a point of view that feels like your own.</p><Link href="/shop" className="text-link">FIND YOUR EVERYDAY <ArrowUpRight size={16}/></Link></section>
    </main>
  );
}
