import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,Diamond,ShieldCheck,Gift,Sparkles,Truck,Instagram} from 'lucide-react';
import {motion} from 'framer-motion';
import {bestsellers,collections,picture,products,testimonials} from './data';
import {departments} from './edits';
import {Newsletter,ProductGrid,Reveal,SectionTitle,TextLink} from './ui';

const values=[{Icon:Sparkles,title:'Exceptional craftsmanship',text:'Hand-finished in small batches'},{Icon:Diamond,title:'Certified quality',text:'18K gold and carefully selected stones'},{Icon:Truck,title:'Insured delivery',text:'Protected from studio to doorstep'},{Icon:Gift,title:'Signature packaging',text:'Presented in our Maison gift box'},{Icon:ShieldCheck,title:'Private checkout',text:'This demo runs on your device'}];
export function Home(){return <>
  <section className="hero">
    <picture><source media="(max-width:640px)" srcSet="/images/hero-mobile.jpg"/><img className="hero-image" fetchPriority="high" src="/images/hero.jpg" alt="Gold earrings and layered necklaces worn in warm studio light"/></picture>
    <div className="hero-shade"/>
    <motion.div className="container hero-inner" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
      <div className="hero-copy"><p className="eyebrow"><span/> The art of fine jewellery</p><h1>Jewellery That<br/> Tells Your <em>Story</em></h1><p>Timeless pieces, thoughtfully crafted to hold the moments and memories that make you, you.</p><div className="hero-actions"><Link className="button ivory" to="/shop">Explore Collection <ArrowRight size={16}/></Link><Link className="hero-story" to="/about">Discover Our Story <ArrowUpRight size={15}/></Link></div></div>
      <span className="hero-caption">The Avelore Signature</span>
    </motion.div>
  </section>
  <section className="container section categories"><Reveal><SectionTitle overline="The Collections" title="Find Your Signature">Pieces to make your own, for every chapter.</SectionTitle></Reveal>
    <div className="category-grid">{collections.slice(0,5).map(c=><Link className="category-card" to={'/collections/'+c.id} key={c.id}><div><img loading="lazy" src={picture(c.image)} alt=""/></div><span>{c.title}<ArrowUpRight size={15}/></span></Link>)}</div>
  </section>
  <section className="wardrobe section"><div className="container"><Reveal className="section-row"><SectionTitle overline="Ready-to-wear" title="The Avelore Wardrobe">Evening dresses, relaxed tailoring and occasionwear.</SectionTitle></Reveal>
    <div className="wardrobe-grid">{departments.map(d=><Link className="wardrobe-card" key={d.id} to={'/fashion/'+d.id}><img src={d.image} alt="" loading="lazy"/><div><h3>{d.title}</h3><span>Shop the collection <ArrowUpRight size={15}/></span></div></Link>)}</div>
  </div></section>
  <section className="section sellers"><div className="container"><Reveal className="section-row"><SectionTitle overline="Most Loved" title="The Maison Favourites"/><TextLink to="/shop?sort=popular">Shop all jewellery</TextLink></Reveal><ProductGrid items={bestsellers}/></div></section>
  <section className="container section"><Reveal className="story-split"><img loading="lazy" src="/images/editorial.jpg" alt="Gold jewellery arranged on folds of brown satin"/><div><p className="eyebrow">The Maison</p><h2>Made slowly.<br/><em>Worn for a lifetime.</em></h2><p>At Maison Avelore, a piece begins with a sketch and takes shape by hand. Our designs draw on the warmth of Indian goldwork and the simplicity of clean, modern forms.</p><TextLink to="/about">Discover our story</TextLink></div></Reveal></section>
  <section className="container section arrivals"><Reveal className="section-row"><SectionTitle overline="Just arrived" title="New to the Maison"/><TextLink to="/shop?sort=newest">Explore new arrivals</TextLink></Reveal><ProductGrid items={products.filter(p=>p.newArrival&&p.kind==='jewellery').reverse().slice(0,4)}/></section>
  <section className="jewel-edits section"><div className="container"><Reveal className="section-row"><SectionTitle overline="Fine jewellery" title="The Collection Edits"/><TextLink to="/shop">Shop all jewellery</TextLink></Reveal><div className="jewel-edit-grid">{collections.slice(5).map(c=><Link className="category-card" key={c.id} to={'/collections/'+c.id}><div><img src={picture(c.image)} alt="" loading="lazy"/></div><span>{c.title}<ArrowUpRight size={15}/></span><p>{c.text}</p></Link>)}</div></div></section>
  <section className="signature"><img src="/images/hero.jpg" alt="" loading="lazy"/><div className="container"><Reveal><p className="eyebrow">The signature collection</p><h2>Gold in its<br/><em>purest expression.</em></h2><Link className="button ivory" to="/shop?metal=Yellow+Gold">Explore Signature <ArrowRight size={15}/></Link></Reveal></div></section>
  <section className="container section"><div className="values">{values.map(({Icon,title,text})=><div key={title}><Icon size={25} strokeWidth={1.2}/><h3>{title}</h3><p>{text}</p></div>)}</div></section>
  <section className="section testimonials"><div className="container"><Reveal><SectionTitle overline="From our clients" title="Jewellery, made personal"/></Reveal><div className="reviews">{testimonials.map(t=><figure key={t.name}><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{t.quote}”</blockquote><figcaption>{t.name} <span>· {t.city}</span></figcaption></figure>)}</div></div></section>
  <section id="instagram" className="section container"><Reveal className="section-row"><SectionTitle overline="Inspiration" title="The Avelore Edit"/><TextLink to="https://www.instagram.com/"><Instagram size={16}/> Explore Instagram</TextLink></Reveal><div className="social-grid">{[2,15,21,27].map(i=><Link key={i} to={'/product/'+products[i].slug} aria-label={products[i].name}><img loading="lazy" src={picture(i,true)} alt={products[i].name}/></Link>)}</div></section>
  <section className="newsletter-band"><Newsletter/></section>
</>}
