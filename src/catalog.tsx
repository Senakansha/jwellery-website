import {useState} from 'react';
import {Link,useParams,useSearchParams} from 'react-router-dom';
import {ChevronRight,SlidersHorizontal,ShoppingBag,Truck} from 'lucide-react';
import {collections,groupLink,money,products} from './data';
import {departments} from './edits';
import {Empty,Price,ProductGrid,Quantity,Save,SectionTitle} from './ui';
import {useShop} from './store';
import {DressWall} from './looks';

const searchable=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export function Catalog({search=false,fashion=false}:{search?:boolean;fashion?:boolean}){
  const {collection}=useParams();
  const department=fashion?departments.find(item=>item.id===collection):undefined;
  const current=fashion?undefined:collections.find(item=>item.id===collection);
  const [params,setParams]=useSearchParams();
  const [expanded,setExpanded]=useState(false);
  const query=search?(params.get('q')??''):'';
  const category=params.get('category')??'';
  const metal=params.get('metal')??'';
  const purity=params.get('purity')??'';
  const price=params.get('price')??'';
  const sort=params.get('sort')??'featured';
  const kundanPageSize=24;
  const requestedCount=Number(params.get('shown'));
  const visibleCount=current?.id==='kundan'?(Number.isSafeInteger(requestedCount)&&requestedCount>kundanPageSize?requestedCount:kundanPageSize):Infinity;
  const [min,max]=price?price.split('-').map(Number):[0,Infinity];
  const base=products.filter(p=>search||(fashion?p.group===department?.id:p.kind==='jewellery'&&(!current||p.group===current.id||p.category.endsWith(' '+current.title))));
  const categories=[...new Set(base.map(p=>p.category))].sort();
  const materials=[...new Set(base.map(p=>p.material))].sort();
  const purities=[...new Set(base.flatMap(p=>p.kind==='jewellery'?[p.purity.split(' ')[0]]:[]))].sort();
  const tokens=searchable(query).trim().split(/\s+/).filter(Boolean);
  const filtered=base.filter(p=>{
    const description=searchable([p.name,p.category,p.material,p.group,p.kind,p.description,p.kind==='jewellery'?p.purity:p.fit].join(' '));
    const matches=tokens.every(token=>token==='women'||token==='men' ? p.group===token || (token==='men'&&p.group==='mens-jewellery') : description.includes(token));
    return matches&&(!category||p.category===category)&&(!metal||p.material===metal)
      &&(!purity||(p.kind==='jewellery'&&p.purity.startsWith(purity+' ')))&&p.price>=min&&p.price<=max;
  });
  filtered.sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='newest'?Number(b.newArrival)-Number(a.newArrival)||b.id-a.id:sort==='popular'?Number(b.bestseller)-Number(a.bestseller)||b.reviews-a.reviews:0);
  function change(key:string,value:string){
    const next=new URLSearchParams(params);
    if(key!=='shown')next.delete('shown');
    if(value)next.set(key,value);else next.delete(key);
    setParams(next,{replace:true,preventScrollReset:true});
  }
  function clear(){setParams(search&&query?{q:query}:{},{replace:true,preventScrollReset:true});}
  if(collection&&!current&&!department)return <div className="container"><Empty title="Collection not found">Discover the complete Maison collection.</Empty></div>;
  return <>{department?<section className="department-hero"><div><p className="eyebrow">Maison Avelore · Ready-to-wear</p><h1>{department.headline}</h1><p>{department.position}</p><a className="button ivory" href="#collection-pieces">Shop {department.title}</a></div><img src={department.image} alt={department.headline} fetchPriority="high"/></section>:<div className="page-banner"><div className="container"><p className="eyebrow">{search?'Find your piece':'The Maison Collection'}</p><h1>{search?'Search Results':current?.title??'All Jewellery'}</h1><p>{search?(query?'Showing matches for “'+query+'”':'Search for a piece, collection or material.'):current?.text??'Explore fine jewellery designed to be worn, kept and passed on.'}</p></div></div>}
  {department&&<DressWall department={department.id}/>}
  <section className="container listing" id="collection-pieces">
    {department?<nav className="collection-tabs" aria-label="Shop fashion">{departments.map(d=><Link className={d.id===department.id?'selected':''} key={d.id} to={groupLink(d.id)}>{d.title}</Link>)}<Link to={department.id==='men'?'/collections/mens-jewellery':'/shop'}>{department.id==='men'?'Men’s Jewellery':'Fine Jewellery'}</Link></nav>:!search&&<nav className="collection-tabs" aria-label="Shop by collection"><Link className={!current?'selected':''} to="/shop">All Jewellery</Link>{collections.map(c=><Link className={current?.id===c.id?'selected':''} key={c.id} to={groupLink(c.id)}>{c.title}</Link>)}</nav>}
    {search&&<form className="catalog-search" key={query} onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);change('q',String(data.get('q')).trim());}}><input name="q" defaultValue={query} aria-label="Search products" placeholder="Try gold rings or solitaire"/><button className="button dark">Search</button></form>}
    <div className="filter-bar"><button className="filter-toggle" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}><SlidersHorizontal size={16}/> Filters</button><div className={'filters '+(expanded?'expanded':'')}>
      <select aria-label="Category" value={category} onChange={e=>change('category',e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select>
      <select aria-label="Material" value={metal} onChange={e=>change('metal',e.target.value)}><option value="">All materials</option>{materials.map(m=><option key={m}>{m}</option>)}</select>
      {purities.length>0&&<select aria-label="Gold purity" value={purity} onChange={e=>change('purity',e.target.value)}><option value="">All gold purities</option>{purities.map(value=><option key={value}>{value}</option>)}</select>}
      <select aria-label="Price range" value={price} onChange={e=>change('price',e.target.value)}><option value="">Any price</option><option value="0-14999">Under ₹15,000</option><option value="15000-29999">₹15,000–₹29,999</option><option value="30000-49999">₹30,000–₹49,999</option><option value="50000-99999">₹50,000–₹99,999</option><option value="100000-199999">₹1,00,000–₹1,99,999</option><option value="200000-999999">₹2,00,000 and above</option></select>
      {(category||metal||purity||price||sort!=='featured')&&<button className="plain clear" onClick={clear}>Clear filters</button>}</div>
      <select aria-label="Sort products" className="sort" value={sort} onChange={e=>change('sort',e.target.value)}><option value="featured">Sort by: Featured</option><option value="popular">Most popular</option><option value="newest">Newest</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div>
    <p className="result-count" aria-live="polite">{filtered.length} {filtered.length===1?'piece':'pieces'}</p>
    {filtered.length?<ProductGrid items={filtered.slice(0,visibleCount)}/>:<div className="empty"><h2>No pieces found</h2><p>Try a different search or broaden your filters.</p><button className="button dark" onClick={()=>setParams({},{replace:true})}>Reset search and filters</button></div>}
    {filtered.length>visibleCount&&<div className="catalog-more">
      <p>Showing {visibleCount} of {filtered.length} pieces</p>
      <button className="button dark" onClick={()=>change('shown',String(visibleCount+kundanPageSize))}>Load more Kundan jewellery</button>
    </div>}
  </section></>;
}

export function ProductPage(){
  const {slug}=useParams();
  const product=products.find(p=>p.slug===slug);
  if(!product)return <div className="container"><Empty title="Piece not found">Explore other pieces in the Maison collection.</Empty></div>;
  return <ProductView key={product.id} product={product}/>;
}
function ProductView({product}:{product:typeof products[number]}){
  const {add}=useShop();
  const [image,setImage]=useState(0);
  const [size,setSize]=useState('');
  const [quantity,setQuantity]=useState(1);
  const [added,setAdded]=useState(false);
  const collection=[...collections,...departments].find(c=>c.id===product.group)!;
  const styling=product.kind==='fashion'?products.filter(p=>p.group===(product.group==='men'?'mens-jewellery':'pearls')).slice(0,4):[];
  return <div className="container product-page"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={12}/><Link to={groupLink(collection.id)}>{collection.title}</Link><ChevronRight size={12}/><span>{product.name}</span></nav>
    <div className="product-detail"><div className={'gallery '+(product.kind==='fashion'?'fashion-gallery':'')}><img className="gallery-main" src={product.images[image]} alt={product.name+(image?' detail':'')}/><div className="thumbnails">{product.images.map((src,i)=><button key={src} type="button" className={image===i?'selected':''} aria-label={i?'Show detail image':'Show full product image'} aria-pressed={image===i} onClick={()=>setImage(i)}><img src={src} alt=""/></button>)}</div></div>
    <div className="product-info"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><Price product={product}/><p className="rating"><span>★</span> {product.rating.toFixed(1)} ({product.reviews} reviews)</p><p>{product.description}</p>
    <form onSubmit={event=>{event.preventDefault();add(product,size,quantity);setAdded(true);}}>{product.sizes.length>0&&<label className="field">Size<select required value={size} onChange={e=>{setSize(e.target.value);setAdded(false);}}><option value="">Select a size</option>{product.sizes.map(s=><option key={s}>{s}</option>)}</select></label>}
    <div className="purchase"><Quantity value={quantity} onChange={value=>{setQuantity(value);setAdded(false);}}/><button className="button dark" disabled={!product.inStock}><ShoppingBag size={17}/>{product.inStock?'Add to Bag':'Sold Out'}</button><Save product={product}/></div></form>
    {added&&<Link className="added-link" to="/cart">View your shopping bag <ChevronRight size={14}/></Link>}
    <p className="delivery-note"><Truck size={18}/> Insured domestic delivery · 3–7 business days</p>
    <details open><summary>{product.kind==='fashion'?'Fabric, fit & care':'Product specifications'}</summary><dl><dt>Material</dt><dd>{product.material}</dd>{product.kind==='fashion'?<><dt>Fit</dt><dd>{product.fit}</dd><dt>Care</dt><dd>{product.care}</dd></>:<><dt>Metal purity</dt><dd>{product.purity}</dd><dt>Approximate weight</dt><dd>{product.weight}</dd></>}</dl></details>
    <details><summary>Delivery &amp; returns</summary><p>Complimentary insured delivery on orders of {money(50000)} or more. Unworn and unaltered pieces may be returned within 14 days in their original packaging.</p><Link to="/faq">Read delivery and care FAQs</Link></details></div></div>
    <section className="section"><SectionTitle overline="From the same collection" title="You may also like"/><ProductGrid items={products.filter(p=>p.group===product.group&&p.id!==product.id).slice(0,4)}/></section>
    {styling.length>0&&<section className="section styling-pairings"><SectionTitle overline="Fine jewellery" title="Complete the look"/><ProductGrid items={styling}/></section>}
  </div>;
}
