import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {products,type Product} from './data';

type Line={id:number;size:string;quantity:number};
function useLocal<T,>(key:string,initial:T){
  const [value,setValue]=useState<T>(()=>{try{const saved=localStorage.getItem(key);return saved?JSON.parse(saved) as T:initial;}catch{return initial;}});
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value));}catch{/* In-memory shopping remains available. */}},[key,value]);
  return [value,setValue] as const;
}
function useShopState(){
  const [cart,setCart]=useLocal<Line[]>('aurelle-cart-v1',[]);
  const [wishlist,setWishlist]=useLocal<number[]>('aurelle-wishlist-v1',[]);
  const [notice,setNotice]=useState('');
  const timer=useRef<number | undefined>(undefined);
  useEffect(()=>()=>window.clearTimeout(timer.current),[]);
  function notify(message:string){
    window.clearTimeout(timer.current);
    setNotice(message);
    timer.current=window.setTimeout(()=>setNotice(''),2600);
  }
  function update(id:number,size:string,quantity:number){
    setCart(lines=>lines.map(line=>line.id===id&&line.size===size?{...line,quantity}:line).filter(line=>line.quantity>0));
  }
  function add(product:Product,size='',quantity=1){
    if(!product.inStock || (product.sizes.length>0&&!product.sizes.includes(size))) return;
    setCart(lines=>{
      const match=lines.find(line=>line.id===product.id&&line.size===size);
      return match ? lines.map(line=>line===match?{...line,quantity:Math.min(99,line.quantity+quantity)}:line) : [...lines,{id:product.id,size,quantity}];
    });
    notify(product.name+' added to your bag');
  }
  function toggle(product:Product){
    const saved=wishlist.includes(product.id);
    setWishlist(ids=>ids.includes(product.id)?ids.filter(id=>id!==product.id):[...ids,product.id]);
    notify(saved?'Removed from your wishlist':'Saved to your wishlist');
  }
  const items=cart.flatMap(line=>{const product=products.find(item=>item.id===line.id);return product?[{...line,product}]:[];});
  const subtotal=items.reduce((sum,line)=>sum+line.product.originalPrice*line.quantity,0);
  const discount=items.reduce((sum,line)=>sum+(line.product.originalPrice-line.product.price)*line.quantity,0);
  const shipping=subtotal-discount>=50000||!items.length?0:350;
  return {items,wishlist,notice,add,update,toggle,subtotal,discount,shipping,total:subtotal-discount+shipping,count:items.reduce((sum,line)=>sum+line.quantity,0),clear:()=>setCart([])};
}
const Shop=createContext<ReturnType<typeof useShopState>|null>(null);
export function ShopProvider({children}:{children:ReactNode}){
  const value=useShopState();
  return <Shop.Provider value={value}>{children}</Shop.Provider>;
}
export function useShop(){
  const shop=useContext(Shop);
  if(!shop)throw new Error('Shop provider is missing.');
  return shop;
}
