import {StrictMode,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Route,Routes,useLocation} from 'react-router-dom';
import {MotionConfig,motion} from 'framer-motion';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './styles.css';
import {ShopProvider} from './store';
import {Empty,Footer,Header,Toast} from './ui';
import {Home} from './home';
import {Catalog,ProductPage} from './catalog';
import {About,Cart,Checkout,Contact,FAQ,Wishlist} from './pages';

function Storefront(){
  const {pathname,hash}=useLocation();
  useEffect(()=>{
    if(hash){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());}
    else window.scrollTo({top:0,behavior:'instant'});
    const label=document.querySelector('h1')?.textContent;
    document.title=pathname==='/'?'Maison Avelore | Jewellery & Ready-to-Wear':(label??'Fine Jewellery')+' | Maison Avelore';
  },[pathname,hash]);
  return <><a className="skip" href="#main">Skip to content</a><Header/><motion.main key={pathname} id="main" initial={{opacity:.4}} animate={{opacity:1}} transition={{duration:.25}}><Routes>
    <Route path="/" element={<Home/>}/><Route path="/shop" element={<Catalog/>}/><Route path="/collections/:collection" element={<Catalog/>}/><Route path="/fashion/:collection" element={<Catalog fashion/>}/><Route path="/search" element={<Catalog search/>}/><Route path="/product/:slug" element={<ProductPage/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/faq" element={<FAQ/>}/><Route path="*" element={<Empty title="Page not found" to="/" label="Return home">The Maison collection is just a click away.</Empty>}/>
  </Routes></motion.main><Footer/><Toast/></>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><MotionConfig reducedMotion="user"><ShopProvider><Storefront/></ShopProvider></MotionConfig></BrowserRouter></StrictMode>);
