import {useEffect,useState,type FormEvent,type ReactNode} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,Diamond,Heart,Instagram,Menu,Search,ShoppingBag,X,Minus,Plus,Check} from 'lucide-react';
import {AnimatePresence,motion} from 'framer-motion';
import {collections,money,type Product} from './data';
import {useShop} from './store';

export function Brand(){return <Link className="brand" to="/" aria-label="Maison Avelore home"><Diamond className="brand-mark" aria-hidden="true"/><span>MAISON AVELORE</span><small>INDIAN FINE JEWELLERY</small></Link>}
export function Header(){
  const {count,wishlist}=useShop();
  const [panel,setPanel]=useState<'menu'|'search'|null>(null);
  const [query,setQuery]=useState('');
  const {key}=useLocation();
  const navigate=useNavigate();
  useEffect(()=>setPanel(null),[key]);
  useEffect(()=>{
    function close(event:KeyboardEvent){if(event.key==='Escape')setPanel(null);}
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  function search(event:FormEvent){event.preventDefault();if(query.trim()){setPanel(null);navigate('/search?q='+encodeURIComponent(query.trim()));}}
  const links=[['Jewellery','/shop'],['Bridal','/collections/bridal'],['Temple Gold','/collections/temple'],['Kundan','/collections/kundan'],['Women','/fashion/women'],['Men','/fashion/men']];
  return <><div className="announcement">Complimentary insured shipping on orders of ₹50,000 or more <span>◆</span></div>
    <header className="header"><div className="nav-shell">
      <button className="icon mobile-menu" aria-label="Toggle menu" aria-expanded={panel==='menu'} onClick={()=>setPanel(panel==='menu'?null:'menu')}>{panel==='menu'?<X/>:<Menu/>}</button>
      <Brand/>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,to])=><NavLink key={to} to={to} end>{label}</NavLink>)}</nav>
      <div className="nav-actions"><button className="icon" aria-label="Search" aria-expanded={panel==='search'} onClick={()=>setPanel(panel==='search'?null:'search')}><Search/></button>
        <Link className="icon nav-wishlist" to="/wishlist" aria-label={wishlist.length+' saved items'}><Heart/>{wishlist.length>0&&<b>{wishlist.length}</b>}</Link>
        <Link className="icon" to="/cart" aria-label={count+' items in shopping bag'}><ShoppingBag/><b>{count}</b></Link></div>
    </div>
    <AnimatePresence>{panel&&<motion.div className="nav-panel" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}>
      {panel==='search'?<form className="search-form" role="search" onSubmit={search}><Search size={20}/><input autoFocus aria-label="Search the store" placeholder="Search for jhumkas, kundan or occasionwear" value={query} onChange={event=>setQuery(event.target.value)} required/><button className="button dark">Search</button><button type="button" className="icon close-search" aria-label="Close search" onClick={()=>setPanel(null)}><X/></button></form>:<nav aria-label="Mobile navigation">{[...links,['Mangalsutras','/collections/mangalsutra'],['Our Story','/about'],['Wishlist','/wishlist']].map(([label,to])=><NavLink key={to} to={to} end>{label}<ArrowRight size={16}/></NavLink>)}</nav>}
    </motion.div>}</AnimatePresence></header></>;
}
export function Newsletter({footer=false}:{footer?:boolean}){
  const [subscribed,setSubscribed]=useState(false);
  const [email,setEmail]=useState('');
  function submit(event:FormEvent){
    event.preventDefault();
    setSubscribed(true);
  }
  return <div className={footer?'footer-news':'newsletter'}>{footer?<h3>Private correspondence</h3>:<><p className="eyebrow">Letters from the Maison</p><h2>Something worth opening.</h2><p>New collections, stories from the atelier and first access to exceptional pieces.</p></>}
    <form className="newsletter-form" onSubmit={submit}><input type="email" aria-label="Email address" placeholder="Your email address" value={email} onChange={event=>{setEmail(event.target.value);setSubscribed(false);}} required/><button type="submit" aria-label="Subscribe to newsletter">{footer?<ArrowRight size={18}/>:'Subscribe'}</button></form>
    {subscribed&&<p className="form-success" role="status"><Check size={14}/> You’re on the demo list.</p>}</div>;
}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div><Brand/><p>Fine jewellery designed in India to be worn for generations.</p><p>Mumbai, India</p><Link to="/#instagram" className="icon" aria-label="View the Instagram inspiration gallery"><Instagram size={18}/></Link></div>
  <div><h3>Explore</h3><Link to="/shop">All Jewellery</Link><Link to="/fashion/women">Women</Link><Link to="/fashion/men">Men</Link>{collections.filter(c=>['bridal','pearls','emeralds','mens-jewellery','gold-objects'].includes(c.id)).map(c=><Link key={c.id} to={'/collections/'+c.id}>{c.title}</Link>)}</div>
  <div><h3>Client Care</h3><Link to="/about">Our Story</Link><Link to="/contact">Contact</Link><Link to="/faq">FAQs & Delivery</Link><Link to="/wishlist">Wishlist</Link></div><Newsletter footer/></div>
  <div className="container footer-bottom"><span>© {new Date().getFullYear()} Maison Avelore</span><span>India · INR ₹</span></div></footer>}
export function Toast(){const {notice}=useShop();return <div className="toast-region" aria-live="polite"><AnimatePresence>{notice&&<motion.div key={notice} className="toast" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}><Check size={17}/>{notice}</motion.div>}</AnimatePresence></div>}
export function Reveal({children,className=''}:{children:ReactNode;className?:string}){return <motion.div className={className} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.48}}>{children}</motion.div>}
export function TextLink({to,children}:{to:string;children:ReactNode}){return <Link className="text-link" to={to}>{children}<ArrowUpRight size={15}/></Link>}
export function SectionTitle({overline,title,children}:{overline:string;title:string;children?:ReactNode}){return <div className="section-title"><p className="eyebrow">{overline}</p><h2>{title}</h2>{children&&<p>{children}</p>}</div>}
export function Quantity({value,onChange}:{value:number;onChange:(value:number)=>void}){return <div className="quantity"><button type="button" aria-label="Decrease quantity" disabled={value<=1} onClick={()=>onChange(value-1)}><Minus size={14}/></button><span aria-label="Quantity">{value}</span><button type="button" aria-label="Increase quantity" disabled={value>=99} onClick={()=>onChange(value+1)}><Plus size={14}/></button></div>}
export function Price({product}:{product:Product}){return <span className="price">{money(product.price)}{product.originalPrice>product.price&&<><del>{money(product.originalPrice)}</del><small>−{Math.round((1-product.price/product.originalPrice)*100)}%</small></>}</span>}
export function Save({product}:{product:Product}){const shop=useShop();const saved=shop.wishlist.includes(product.id);return <motion.button whileTap={{scale:.82}} type="button" className={'icon save '+(saved?'saved':'')} aria-label={saved?'Remove '+product.name+' from wishlist':'Save '+product.name+' to wishlist'} aria-pressed={saved} onClick={()=>shop.toggle(product)}><Heart size={19} fill={saved?'currentColor':'none'}/></motion.button>}
export function ProductCard({product}:{product:Product}){
  const {add}=useShop();
  const [sizing,setSizing]=useState(false);
  const to='/product/'+product.slug;
  return <article className={'product-card '+product.kind}><div className="product-media">
    <Link to={to} aria-label={'View '+product.name}><img loading="lazy" src={product.images[0]} alt={product.name}/><img loading="lazy" className="alternate" src={product.images[1]} alt=""/></Link>
    {(product.bestseller||product.newArrival)&&<span className="badge">{product.bestseller?'Bestseller':'New Arrival'}</span>}<Save product={product}/>
    <div className="quick-panel">{sizing?<div className="quick-sizes"><span>Size</span>{product.sizes.map(size=><button key={size} onClick={()=>{add(product,size);setSizing(false);}}>{size}</button>)}<button aria-label="Close size options" onClick={()=>setSizing(false)}><X size={13}/></button></div>:<button className="quick" disabled={!product.inStock} onClick={()=>product.sizes.length?setSizing(true):add(product)}>{product.inStock?<><Plus size={14}/> Quick add</>:'Sold out'}</button>}</div>
  </div><div className="product-copy"><Link to={to}>{product.name}</Link><p>{product.material}</p><Price product={product}/></div></article>;
}
export function ProductGrid({items}:{items:Product[]}){return <div className="product-grid">{items.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
export function Empty({title,children,to='/shop',label='Explore jewellery'}:{title:string;children:ReactNode;to?:string;label?:string}){return <div className="empty"><h2>{title}</h2><p>{children}</p><Link className="button dark" to={to}>{label}<ArrowRight size={15}/></Link></div>}
