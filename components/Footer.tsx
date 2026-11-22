'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowUpRight, Instagram, MoveRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <footer className="footer footer-v2">
      <div className="footer-main-grid">
        <div className="footer-brand-block">
          <Link href="/" className="wordmark footer-logo">FORME<span>.</span></Link>
          <p>Considered pieces.<br/>Everyday confidence.</p>
          <a className="footer-social" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={15}/> FOLLOW THE EVERYDAY <ArrowUpRight size={13}/></a>
        </div>
        <div className="footer-column"><p className="footer-heading">EXPLORE</p><Link href="/shop">Shop all</Link><Link href="/collections/shirts">Shirts</Link><Link href="/collections/denim">Denim</Link><Link href="/collections/layers">Layers</Link><Link href="/campaign">The edit</Link></div>
        <div className="footer-column"><p className="footer-heading">YOUR FORME</p><Link href="/wishlist">Wishlist</Link><Link href="/cart">Your bag</Link><a href="mailto:hello@forme.example">Contact us</a><a href="mailto:hello@forme.example?subject=Sizing%20help">Sizing help</a><a href="mailto:hello@forme.example?subject=Order%20support">Order support</a></div>
        <div className="footer-newsletter"><p className="footer-heading">A NOTE FROM FORME</p><h3>Good things,<br/><i>occasionally.</i></h3><p>New rotations, considered edits and a little inspiration. No noise.</p><form onSubmit={submit}><label className="sr-only" htmlFor="footer-email">Email address</label><input id="footer-email" type="email" required placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} disabled={submitted}/><button type="submit" aria-label="Subscribe"><MoveRight size={18}/></button></form><span className="footer-form-note">{submitted ? 'THANK YOU — YOU’RE ON THE LIST.' : 'BY SIGNING UP, YOU AGREE TO RECEIVE OCCASIONAL EMAILS.'}</span></div>
      </div>
      <div className="footer-callout"><span>FEWER PIECES. BETTER CHOICES.</span><span>MADE FOR THE EVERYDAY <i>·</i> PAKISTAN</span><Link href="/shop">SHOP THE COLLECTION <ArrowUpRight size={14}/></Link></div>
      <div className="footer-bottom"><span>© 2026 FORME STUDIO</span><span>DESIGNED FOR THE EVERYDAY · PAKISTAN</span><span>PRICES IN PKR</span></div>
    </footer>
  );
}
