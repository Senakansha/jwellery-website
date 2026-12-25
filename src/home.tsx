import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,Diamond,ShieldCheck,Gift,Sparkles,Truck,Instagram} from 'lucide-react';
import {motion} from 'framer-motion';
import {bestsellers,collections,picture,products,testimonials} from './data';
import {departments} from './edits';
import {DressWall} from './looks';
import {Newsletter,ProductGrid,Reveal,SectionTitle,TextLink} from './ui';

const values=[{Icon:Sparkles,title:'Indian craftsmanship',text:'Inspired by regional goldwork'},{Icon:Diamond,title:'Gold purity',text:'Explore 18K and 22K designs'},{Icon:Truck,title:'Insured delivery',text:'Across India'},{Icon:Gift,title:'Signature packaging',text:'Presented in an Avelore gift box'},{Icon:ShieldCheck,title:'Demo checkout',text:'No payment details required'}];
const featuredCollections=['bridal','temple','kundan','mangalsutra','everyday'];
export function Home(){return <>
  <section className="hero">
    <picture><source media="(max-width:640px)" srcSet="/images/heritage-mobile.jpg"/><img className="hero-image" fetchPriority="high" src="/images/heritage.jpg" alt="An Indian bride in red silk wearing layered temple gold jewellery and jhumkas"/></picture>
    <div className="hero-shade"/>
    <motion.div className="container hero-inner" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
      <div className="hero-copy"><p className="eyebrow"><span/> The Avelore Bridal Edit</p><h1>Gold for the days<br/> we <em>remember.</em></h1><p>From the first ceremony to the last dance. Wedding gold, kundan and heirloom-inspired jewellery for every celebration.</p><div className="hero-actions"><Link className="button ivory" to="/collections/bridal">Explore Bridal <ArrowRight size={16}/></Link><Link className="hero-story" to="/shop">Shop All Jewellery <ArrowUpRight size={15}/></Link></div></div>
      <span className="hero-caption">The Wedding Collection</span>
    </motion.div>
  </section>
  <section className="container section categories"><Reveal><SectionTitle overline="The Avelore Collections" title="Jewellery for Every Occasion">Wedding heirlooms, festive statements and gold for every day.</SectionTitle></Reveal>
    <div className="category-grid">{featuredCollections.map(id=>collections.find(c=>c.id===id)!).map(c=><Link className="category-card" to={'/collections/'+c.id} key={c.id}><div><img loading="lazy" src={picture(c.image)} alt=""/></div><span>{c.title}<ArrowUpRight size={15}/></span></Link>)}</div>
  </section>
  <section className="section sellers"><div className="container"><Reveal className="section-row"><SectionTitle overline="Most Loved" title="The Maison Favourites"/><TextLink to="/shop?sort=popular">Shop all jewellery</TextLink></Reveal><ProductGrid items={bestsellers}/></div></section>
  <section className="container section"><Reveal className="story-split"><img loading="lazy" src="/images/gold-editorial.jpg" alt="Temple necklace, peacock jhumkas and an antique gold bangle on sandstone"/><div><p className="eyebrow">22K Gold · 916 Purity</p><h2>The Indian<br/><em>Gold Edit</em></h2><p>Explore Lakshmi temple necklaces, peacock jhumkas and granulated bangles. Product pages show metal purity, weight and size where applicable.</p><TextLink to="/shop?purity=22K">Shop 22K Gold</TextLink></div></Reveal></section>
  <section className="container section arrivals"><Reveal className="section-row"><SectionTitle overline="Just arrived" title="New to the Maison"/><TextLink to="/shop?sort=newest">Explore new arrivals</TextLink></Reveal><ProductGrid items={products.filter(p=>p.newArrival&&p.kind==='jewellery').reverse().slice(0,4)}/></section>
  <section className="jewel-edits section"><div className="container"><Reveal className="section-row"><SectionTitle overline="Fine jewellery" title="Shop by Jewellery Type"/><TextLink to="/shop">Shop all jewellery</TextLink></Reveal><div className="jewel-edit-grid">{collections.slice(0,4).map(c=><Link className="category-card" key={c.id} to={'/collections/'+c.id}><div><img src={picture(c.image)} alt="" loading="lazy"/></div><span>{c.title}<ArrowUpRight size={15}/></span><p>{c.text}</p></Link>)}</div></div></section>
  <section className="signature"><img src="/images/heritage-craft.jpg" alt="" loading="lazy"/><div className="container"><Reveal><p className="eyebrow">The Festive Edit</p><h2>Kundan for<br/><em>the celebrations.</em></h2><Link className="button ivory" to="/collections/kundan">Explore Kundan <ArrowRight size={15}/></Link></Reveal></div></section>
  <section className="wardrobe section"><div className="container"><Reveal className="section-row"><SectionTitle overline="Ready-to-wear" title="The Avelore Wardrobe">Occasionwear and tailoring to pair with your jewellery.</SectionTitle></Reveal>
    <div className="wardrobe-grid">{departments.map(d=><Link className="wardrobe-card" key={d.id} to={'/fashion/'+d.id}><img src={d.image} alt="" loading="lazy"/><div><h3>{d.title}</h3><span>Shop the collection <ArrowUpRight size={15}/></span></div></Link>)}</div>
  </div></section>
  <DressWall/>
  <section className="container section"><div className="values">{values.map(({Icon,title,text})=><div key={title}><Icon size={25} strokeWidth={1.2}/><h3>{title}</h3><p>{text}</p></div>)}</div></section>
  <section className="section testimonials"><div className="container"><Reveal><SectionTitle overline="From our clients" title="Jewellery, made personal"/></Reveal><div className="reviews">{testimonials.map(t=><figure key={t.name}><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{t.quote}”</blockquote><figcaption>{t.name} <span>· {t.city}</span></figcaption></figure>)}</div></div></section>
  <section id="instagram" className="section container"><Reveal className="section-row"><SectionTitle overline="Inspiration" title="The Avelore Edit"/><TextLink to="https://www.instagram.com/"><Instagram size={16}/> Explore Instagram</TextLink></Reveal><div className="social-grid">{[2,15,21,27].map(i=><Link key={i} to={'/product/'+products[i].slug} aria-label={products[i].name}><img loading="lazy" src={picture(i,true)} alt={products[i].name}/></Link>)}</div></section>
  <section className="newsletter-band"><Newsletter/></section>
</>}
