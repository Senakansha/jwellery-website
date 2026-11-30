import {attire,departments,newJewellery} from './edits';
import {kundanDesigns} from './kundan';

export const collections = [
  {id:'rings', title:'Rings', image:0, text:'Sculptural bands, luminous solitaires and rings to mark a moment.'},
  {id:'necklaces', title:'Necklaces', image:12, text:'Close to the heart, from delicate pendants to striking silhouettes.'},
  {id:'earrings', title:'Earrings', image:18, text:'From discreet points of light to shapes that catch every glance.'},
  {id:'bracelets', title:'Bracelets', image:24, text:'Gold that follows the movement of your wrist.'},
  {id:'bridal', title:'Bridal Jewellery', image:140, text:'Wedding haars, chokers, bangles and diamond sets for the ceremonies that matter.'},
  {id:'pearls', title:'Pearls', image:36, text:'Softly luminous freshwater pearls set in warm gold.'},
  {id:'emeralds', title:'Emeralds', image:40, text:'Deep green stones in clean, sculptural gold settings.'},
  {id:'mens-jewellery', title:'Men’s Jewellery', image:44, text:'Signets, chains and cufflinks with quiet character.'},
  {id:'gold-objects', title:'The Gold Objects', image:48, text:'Jewels for the lapel, neckline and ankle.'},
  {id:'temple', title:'Temple Gold', image:132, text:'Lotus, peacock and Lakshmi motifs in warm antique-finish gold.'},
  {id:'kundan', title:'Kundan', image:136, text:'Explore wedding haars, pearl-fringed chandbalis, bridal ornaments and coloured stone settings.'},
  {id:'mangalsutra', title:'Mangalsutras', image:144, text:'Black beads and gold, from an understated daily chain to a statement pendant.'},
  {id:'everyday', title:'Everyday Gold', image:146, text:'Lightweight gold and small touches of colour for every day.'},
];
const designs = [
  ['The Serein Ring','The Solstice Band','The Céleste Ring','The Arc Band','The Élan Ring','The Alba Eternity Band'],
  ['The Vesper Ring','The Lueur Solitaire','The Amara Halo','The Iris Solitaire','The Oriel Ring','The Étoile Ring'],
  ['The Lumière Pendant','The Ondine Necklace','The Alba Chain','The Lune Pendant','The Noé Necklace','The Éclat Collar'],
  ['The Vesper Studs','The Mira Studs','The Aube Studs','The Iris Drops','The Sola Hoops','The Nacre Earrings'],
  ['The Sola Cuff','The Ondine Bangle','The Lueur Bracelet','The Aurelia Cuff','The Alba Bracelet','The Mira Bracelet'],
  ['The Amara Bridal Set','The Serein Bridal Set','The Étoile Bridal Set','The Lumière Bridal Set','The Céleste Bridal Set','The Noé Bridal Set'],
];
const prices = [
  [38900,44500,62900,35900,51900,98500],[74900,85900,124900,119500,138000,149000],
  [44900,56500,38900,68900,79500,112000],[34900,39900,44500,49500,52900,63900],
  [54900,65800,74900,60500,52500,82900],[189500,219000,245000,279000,315000,345000],
];
const details = [
  ['A rounded dome tapers to a narrow band.','Closely spaced ridges catch the light along the curve of the band.','An emerald-cut diamond sits between two polished shoulders.','A ribbon of gold twists into a low, sculptural profile.','A pavé ribbon crosses a polished gold band.','A continuous line of round diamonds gives this band its rhythm.'],
  ['A pear-cut centre stone is framed by a halo of round diamonds.','A marquise-cut diamond is held above a slender gold band.','A round centre diamond sits within a cushion-shaped halo.','An oval diamond is paired with a clean, polished band.','Baguette-cut diamonds form a geometric row.','Marquise and round stones form a floral cluster.'],
  ['A polished oval medallion hangs from a fine gold chain.','A gently curved bar follows the line of the collarbone.','Oval gold links are polished to a soft gleam.','A halo of round diamonds traces a pear-cut pendant.','Four diamond petals meet in a small floral pendant.','Round diamonds outline an open heart.'],
  ['Round brilliant diamonds are held in small gold prong settings.','A fine diamond halo frames each round centre stone.','Step-cut stones give these studs their clean rectangular profile.','Pear-cut diamonds hang beneath round studs.','A narrow row of round diamonds follows the curve of each hoop.','Marquise diamonds are arranged as small flowers.'],
  ['A wide open cuff curves around the wrist with an undulating edge.','A polished gold bangle with a gently rounded profile.','Round diamonds are spaced along a smooth, wide band.','Polished gold and pavé cross at the front of the cuff.','A fine chain of oval links sits softly against the wrist.','An elongated diamond-set link anchors a bold gold chain.'],
  ['A floral necklace accompanies a pear-shaped halo ring.','A pear-shaped drop echoes a round diamond and pavé ring.','A graduated diamond necklace is paired with a solitaire and pavé band.','Leaf-shaped clusters are carried through the necklace and ring.','A baguette necklace with a rectangular drop complements a step-cut ring.','A pear-shaped drop and round halo ring bring two classic cuts together.'],
];
const featured = [0,12,18,24,5,15,22,30];
export const picture = (id:number, detail=false) => '/images/jewel-'+id+(detail?'-detail':'')+'.jpg';
const slugify=(name:string)=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll(' ','-');
const originalJewellery = designs.flatMap((row,r) => row.map((name,i) => {
  const id=r*6+i;
  const group=collections[Math.max(0,r-1)].id;
  const diamond=r===1 || r===3 || r===5 || (r===0 && [2,4,5].includes(i)) || (r===2 && i>=3) || (r===4 && [2,3,5].includes(i));
  const category = r<2 ? (r===1 && [0,1,2,3].includes(i) ? 'Engagement Rings' : diamond ? 'Diamond Rings' : 'Gold Rings') : r===2 ? (diamond?'Diamond Necklaces':'Gold Necklaces') : r===3 ? (i===4?'Hoop Earrings':i<=2?'Stud Earrings':'Earrings') : r===4?'Bracelets':'Bridal Jewellery';
  const price=prices[r][i];
  const material=diamond?'Gold & Diamonds':'Yellow Gold';
  return {
    id,name,slug:slugify(name), group,category,price,kind:'jewellery' as const,
    originalPrice:id%5===2?price+4500:price,
    description: details[r][i]+' Crafted in polished 18-karat gold'+(diamond?' with hand-set diamonds.':'.'),
    material,purity:'18K (750)',weight:(2.65+r*2.05+i*.59).toFixed(2)+' g',
    sizes:r<2?['10','12','14','16','18']:r===4?['16 cm','17 cm','18 cm']:[],
    images:[picture(id),picture(id,true)],rating:Number((4.6+(id%5)*.1).toFixed(1)),reviews:8+(id*17)%71,
    inStock:id!==34,bestseller:featured.includes(id),newArrival:[3,9,16,21,27,32].includes(id)
  };
}));
export type Product = Omit<typeof originalJewellery[number],'kind'|'purity'|'weight'> & (
  {kind:'jewellery';purity:string;weight:string} | {kind:'fashion';fit:string;care:string}
);
const heritageDesigns = [
  ['Lakshmi Temple Necklace','temple','Temple Necklaces',128900,'Yellow Gold','A sculpted Lakshmi pendant is framed by beads and repeating temple motifs.','36.8'],
  ['Mayura Gold Jhumkas','temple','Jhumkas',58900,'Yellow Gold','Peacock motifs sit above finely detailed bell-shaped drops.','15.2'],
  ['Kamala Lotus Pendant','temple','Temple Pendants',39500,'Yellow Gold','A raised lotus motif sits on a finely worked antique-finish pendant.','9.1'],
  ['Valli Temple Bangle','temple','Bangles',78500,'Yellow Gold','Granulated gold borders frame an ornate antique-finish bangle.','19.4'],
  ['Noor Emerald Kundan Choker','kundan','Kundan Necklaces',119900,'Gold & Kundan','Clear kundan settings and emerald-green drops frame the neckline.','27.2'],
  ['Meher Kundan Chandbalis','kundan','Chandbalis',46500,'Gold & Kundan','Crescent earrings with luminous settings and a delicate fringe.','12.8'],
  ['Gul Kundan Ring','kundan','Kundan Rings',35900,'Gold & Kundan','A ruby-red centre sits inside a border of luminous kundan settings.','7.4'],
  ['Sitara Kundan Bracelet','kundan','Kundan Bracelets',54900,'Gold & Kundan','Pearl accents soften a procession of kundan-set links.','14.6'],
  ['Anvaya Bridal Haar','bridal','Bridal Necklaces',279000,'Yellow Gold','Layered gold strands give this long wedding necklace its generous silhouette.','69.5'],
  ['Aarohi Maang Tikka','bridal','Maang Tikkas',43900,'Yellow Gold','A sculptural gold drop rests below a fine centre-parting chain.','11.6'],
  ['Veda Wedding Choker Set','bridal','Bridal Jewellery',219000,'Yellow Gold','An ornate wedding choker is paired with matching earrings.','54.7'],
  ['Raaga Bridal Bangle','bridal','Bangles',115000,'Gold & Gemstones','Ruby-coloured accents punctuate a richly worked gold bangle.','28.2'],
  ['Anaya Gold Mangalsutra','mangalsutra','Mangalsutras',54900,'Yellow Gold','Black beads lead to a sculpted gold centrepiece.','12.2'],
  ['Diya Daily Mangalsutra','mangalsutra','Mangalsutras',30500,'Yellow Gold','A short, light black-bead chain with a small gold pendant.','6.4'],
  ['Amba Paisley Pendant','everyday','Gold Necklaces',32900,'Yellow Gold','A softly curved paisley pendant sits on a fine gold chain.','7.1'],
  ['Leela Garnet Ring','everyday','Gemstone Rings',38900,'Gold & Gemstones','A garnet-coloured centre brings a warm red note to a polished gold ring.','8.2'],
] as const;
const heritageProducts:Product[]=heritageDesigns.map(([name,group,category,price,material,description,weight],index)=>{
  const photo=132+index;
  const purity=group==='kundan'||material==='Gold & Gemstones'?'18K (750)':'22K (916)';
  const sizes=category.endsWith('Rings')?['10','12','14','16','18']:category==='Bangles'?['2.4','2.6','2.8']:category.endsWith('Bracelets')?['16 cm','17 cm','18 cm']:[];
  return {id:196+index,name,slug:slugify(name),group,category,price,originalPrice:price,material,description,weight:weight+' g',purity,sizes,images:[picture(photo),picture(photo,true)],kind:'jewellery',rating:4.8,reviews:10+index,inStock:true,bestseller:[0,5,8,12].includes(index),newArrival:true};
});
export const products:Product[] = [
  ...originalJewellery,
  ...[...newJewellery,...attire].map((item,index):Product=>{
    const id=36+index;
    const clothing=Boolean(item.fit);
    const piece={
      ...item,id,slug:slugify(item.name),originalPrice:item.price+(index%7===5?(clothing?1800:4500):0),
      sizes:item.sizes??(clothing?['XS','S','M','L','XL']:[]),images:[picture(item.imageId??id),picture(item.imageId??id,true)],
      rating:4.7+(index%3)*.1,reviews:4+(index*3)%24,inStock:true,bestseller:false,newArrival:index%4===0,
    };
    return clothing
      ? {...piece,kind:'fashion',fit:item.fit!,care:item.material.includes('Silk')||item.material==='Wool Blend'?'Professional dry clean':'Gentle cold wash. Hang to dry.'}
      : {...piece,kind:'jewellery',purity:'18K (750)',weight:(4.4+index*.81).toFixed(2)+' g'};
  }),
  ...heritageProducts,
  ...kundanDesigns.map((design):Product=>{
    const photo=148+design.index;
    return {
      id:212+design.index,name:design.name,slug:slugify(design.name),group:'kundan',category:design.category,
      price:design.price,originalPrice:design.price,material:design.material,description:design.description,
      purity:'18K (750)',weight:design.weight,sizes:design.sizes,
      images:[picture(photo),picture(photo,true)],kind:'jewellery',
      rating:4.7+(design.index%3)*.1,reviews:3+design.index%19,inStock:true,
      bestseller:false,newArrival:design.index%8===0,
    };
  }),
];
export function groupLink(group:string){
  return departments.some(department=>department.id===group)?'/fashion/'+group:'/collections/'+group;
}
export const bestsellers=[...heritageProducts.filter(p=>p.bestseller),...featured.slice(0,4).map(id=>products[id])];
export const money=(amount:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(amount);
export const testimonials=[
  {name:'Ananya M.',city:'Mumbai',quote:'The Serein Ring is even more beautiful in person. The weight, the finish, the way it catches the light. I wear it almost every day.'},
  {name:'Ishita R.',city:'Bengaluru',quote:'My earrings arrived in the most beautiful box. I bought them for my wedding and have found an excuse to wear them every week since.'},
  {name:'Meera S.',city:'New Delhi',quote:'I wanted something I could pass on to my daughter. The Lumière Pendant felt right the moment I put it on.'},
];
export const faqs=[
  ['Where do you deliver?','We offer insured delivery within India. Standard shipping is ₹350, and is complimentary on orders of ₹50,000 or more. Allow 3–7 business days.'],
  ['How do I find my ring size?','Measure the inside diameter of a ring that fits and compare it with your Indian ring size. Our concierge can help if you are between sizes.'],
  ['What materials do you use?','Our demo catalogue includes 18-karat and 22-karat gold designs, alongside diamond, pearl and kundan pieces. Each product page lists its metal purity and materials.'],
  ['What is your return policy?','Unworn, unaltered pieces can be returned within 14 days of delivery in their original packaging. Contact our concierge to arrange a return.'],
  ['How should I care for my jewellery?','Wipe each piece with a soft cloth after wearing it and store it separately. Remove your jewellery before swimming, exercising or applying fragrance.'],
  ['Can I place an actual order?','This storefront is a demonstration. Checkout creates a temporary order confirmation on your device and does not request payment details.'],
];
