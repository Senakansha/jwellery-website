export const departments = [
  {id:'women',title:'Women',headline:'The womenswear collection',image:'/images/women.jpg',position:'Tailored ease and evening silhouettes, from daylight to after dark.'},
  {id:'men',title:'Men',headline:'The menswear collection',image:'/images/men.jpg',position:'Relaxed tailoring, occasionwear and everyday pieces in natural fabrics.'},
] as const;

type EditItem = {
  name:string; group:string; category:string; price:number; material:string; description:string; sizes?:string[]; fit?:string; imageId?:number;
};
export const newJewellery:EditItem[] = [
  {name:'The Nacre Drops',group:'pearls',category:'Pearl Earrings',price:38500,material:'Gold & Pearls',description:'Luminous freshwater pearls suspend from slender polished gold hooks.'},
  {name:'The Serein Pearl Strand',group:'pearls',category:'Pearl Necklaces',price:58900,material:'Gold & Pearls',description:'A near-round freshwater pearl strand finished with a gold clasp.'},
  {name:'The Ondine Pearl Ring',group:'pearls',category:'Pearl Rings',price:32900,material:'Gold & Pearls',description:'A single freshwater pearl rests on a sculptural gold band.',sizes:['10','12','14','16','18']},
  {name:'The Alba Pearl Bracelet',group:'pearls',category:'Pearl Bracelets',price:36500,material:'Gold & Pearls',description:'A strand of softly luminous pearls curves around the wrist.',sizes:['16 cm','17 cm','18 cm']},
  {name:'The Verdure Solitaire',group:'emeralds',category:'Emerald Rings',price:87900,material:'Gold & Emeralds',description:'A rectangular emerald sits proud of a warm gold band.',sizes:['10','12','14','16','18']},
  {name:'The Viridian Pendant',group:'emeralds',category:'Emerald Necklaces',price:64500,material:'Gold & Emeralds',description:'A single deep-green emerald hangs on a delicate gold chain.'},
  {name:'The Sylva Drops',group:'emeralds',category:'Emerald Earrings',price:69500,material:'Gold & Emeralds',description:'Gold settings frame a pair of drop-shaped emeralds.'},
  {name:'The Jardin Bracelet',group:'emeralds',category:'Emerald Bracelets',price:124900,material:'Gold & Emeralds',description:'A continuous line of vivid green stones follows the wrist.',sizes:['16 cm','17 cm','18 cm']},
  {name:'The Atelier Signet',group:'mens-jewellery',category:'Signet Rings',price:61900,material:'Yellow Gold',description:'A polished face and sculptural shoulders give this signet its weight.',sizes:['16','18','20','22','24']},
  {name:'The Vesper Curb Chain',group:'mens-jewellery',category:'Gold Necklaces',price:82900,material:'Yellow Gold',description:'Flat interlocking links form a close, fluid gold chain.'},
  {name:'The Meridian Cufflinks',group:'mens-jewellery',category:'Cufflinks',price:44900,material:'Yellow Gold',description:'A pair of square gold cufflinks with clean polished faces.'},
  {name:'The Atlas Link Bracelet',group:'mens-jewellery',category:'Bracelets',price:98900,material:'Yellow Gold',description:'Substantial gold links give way to a neatly integrated clasp.',sizes:['18 cm','19 cm','20 cm']},
  {name:'The Aube Fold Brooch',group:'gold-objects',category:'Brooches',price:49900,material:'Yellow Gold',description:'A single sculptural fold of gold designed to sit against a lapel.'},
  {name:'The Lumière Bar Brooch',group:'gold-objects',category:'Brooches',price:58500,material:'Gold & Diamonds',description:'A slim diamond-set bar brings a line of light to a jacket or dress.'},
  {name:'The Sola Choker',group:'gold-objects',category:'Gold Necklaces',price:115000,material:'Yellow Gold',description:'A polished gold choker shaped to follow the collarbone.'},
  {name:'The Ondine Anklet',group:'gold-objects',category:'Anklets',price:28900,material:'Yellow Gold',description:'A fine gold chain sits lightly at the ankle.',sizes:['22 cm','24 cm','26 cm']},
];

const originalAttire:EditItem[] = [
  {name:'The Nocturne Column Gown',group:'women',category:'Evening Dresses',price:28400,material:'Silk Satin',description:'A floor-length black column with a clean neckline and a soft sheen.',fit:'Slim through the body'},
  {name:'The Alba Crêpe Midi',group:'women',category:'Midi Dresses',price:16800,material:'Viscose Crêpe',description:'An ivory midi with sculpted seams and an easy hem.',fit:'Fitted at the waist'},
  {name:'The Garnet Draped Gown',group:'women',category:'Evening Dresses',price:29500,material:'Silk Satin',description:'A deep burgundy evening gown with fluid draping through the waist.',fit:'Fitted bodice, fluid skirt'},
  {name:'The Jardin Linen Dress',group:'women',category:'Midi Dresses',price:13900,material:'Linen',description:'Olive linen with a clean neckline and gentle movement through the skirt.',fit:'Easy through the body'},
  {name:'The Solstice Wrap Dress',group:'women',category:'Midi Dresses',price:18900,material:'Silk Satin',description:'Champagne satin crosses at the waist and falls into a fluid skirt.',fit:'Adjustable wrap waist'},
  {name:'The Vesper Slip Dress',group:'women',category:'Evening Dresses',price:19800,material:'Silk Satin',description:'Espresso silk with fine straps and an understated bias drape.',fit:'Skims the body'},
  {name:'The Clarté Evening Blazer',group:'women',category:'Tailoring',price:20900,material:'Wool Blend',description:'An ivory blazer with a clean shoulder and a gently shaped waist.',fit:'Structured fit'},
  {name:'The Roseau Silk Blouse',group:'women',category:'Tops',price:11200,material:'Silk',description:'Muted rose silk with a soft neckline and a light, fluid sleeve.',fit:'Relaxed fit'},
  {name:'The Dune Linen Suit',group:'men',category:'Suits',price:32900,material:'Linen',description:'A coordinated ivory linen jacket and trouser with soft construction.',fit:'Relaxed tailoring'},
  {name:'The Minuit Dinner Jacket',group:'men',category:'Tailoring',price:24800,material:'Wool Blend',description:'An evening jacket with a sharp black silhouette and understated lapels.',fit:'Tailored fit'},
  {name:'The Sable Trouser',group:'men',category:'Trousers',price:9900,material:'Wool Blend',description:'Taupe trousers with a pressed crease and a clean, straight leg.',fit:'Straight leg',sizes:['28','30','32','34','36','38']},
  {name:'The Terre Linen Blazer',group:'men',category:'Tailoring',price:19200,material:'Linen',description:'Warm brown linen, cut with a soft shoulder and a quiet texture.',fit:'Relaxed tailoring'},
  {name:'The Atelier Band-Collar Kurta',group:'men',category:'Kurtas',price:10900,material:'Cotton',description:'Warm white cotton with a band collar and a straight hem.',fit:'Straight fit'},
  {name:'The Nuit Silk Kurta',group:'men',category:'Kurtas',price:17500,material:'Silk',description:'Midnight silk with a subtle sheen and a clean, elongated line.',fit:'Straight fit'},
  {name:'The Olive Overshirt',group:'men',category:'Shirts',price:8900,material:'Cotton',description:'An olive layer cut for an easy fit over a shirt or tee.',fit:'Relaxed fit'},
  {name:'The Craie Linen Shirt',group:'men',category:'Shirts',price:7800,material:'Linen',description:'Cream linen with an easy collar and a softly textured finish.',fit:'Regular fit'},
];

type ClothingStyle = {
  name:string; category:string; material:string; price:number; detail:string; waistSized?:boolean;
};
const womenStyles:ClothingStyle[] = [
  {name:'Soirée Gown',category:'Evening Dresses',material:'Silk Satin',price:26900,detail:'A softly draped evening gown with a fluid satin skirt.'},
  {name:'Rive Midi Dress',category:'Midi Dresses',material:'Viscose Crêpe',price:15900,detail:'A crepe midi that follows the waist and falls into an easy hem.'},
  {name:'Soleil Day Dress',category:'Day Dresses',material:'Linen',price:12900,detail:'Lightly structured linen for warm days and an easy drape.'},
  {name:'Vallée Cocktail Dress',category:'Cocktail Dresses',material:'Viscose Crêpe',price:19900,detail:'A tailored cocktail silhouette with a clean, sculptural line.'},
  {name:'Ligne Blazer',category:'Tailoring',material:'Wool Blend',price:21400,detail:'A structured blazer with a clean shoulder and softly shaped waist.'},
  {name:'Brume Blouse',category:'Tops',material:'Silk',price:9400,detail:'A fluid silk blouse that layers neatly under a jacket.'},
  {name:'Orbe Trouser',category:'Trousers',material:'Wool Blend',price:10900,detail:'Light tailoring, a smooth waistband and a straight leg.',waistSized:true},
  {name:'Allée Midi Skirt',category:'Skirts',material:'Viscose Crêpe',price:11900,detail:'A gently flared midi skirt with a fluid hem.'},
];
const menStyles:ClothingStyle[] = [
  {name:'Rivage Suit',category:'Suits',material:'Linen',price:29900,detail:'An airy two-piece suit with a soft shoulder and clean lines.'},
  {name:'Cendre Blazer',category:'Tailoring',material:'Wool Blend',price:20900,detail:'A softly structured jacket designed to layer over a light shirt.'},
  {name:'Faubourg Trouser',category:'Trousers',material:'Wool Blend',price:10900,detail:'A straight tailored leg with a pressed crease.',waistSized:true},
  {name:'Ardoise Shirt',category:'Shirts',material:'Cotton',price:7400,detail:'A clean button-down shirt with a crisp, breathable weave.'},
  {name:'Sutra Kurta',category:'Kurtas',material:'Cotton',price:11500,detail:'A band collar and long, clean silhouette in lightweight cotton.'},
  {name:'Indus Waistcoat',category:'Waistcoats',material:'Linen Blend',price:12400,detail:'A Nehru collar and a neat row of buttons for occasionwear.'},
  {name:'Terrasse Overshirt',category:'Shirts',material:'Cotton Twill',price:8900,detail:'Structured cotton twill cut to layer comfortably over a tee.'},
  {name:'Aube Knit Polo',category:'Knitwear',material:'Cotton Knit',price:7900,detail:'A fine knit polo with an open neckline and gentle stretch.'},
];

function expandWardrobe(group:'women'|'men',styles:ClothingStyle[],colors:string[],firstImage:number):EditItem[]{
  return styles.flatMap((style,row)=>colors.flatMap((color,column)=>['Regular','Long'].map((length,index)=>({
    name:style.name+' in '+color+' '+length,
    group,category:style.category,material:style.material,price:style.price+column*200+index*500,
    description:style.detail+' Finished in '+color.toLowerCase()+'.',
    fit:length==='Long'?'Extended length for a taller frame':'Standard length',
    sizes:style.waistSized?(group==='women'?['24','26','28','30','32','34']:['28','30','32','34','36','38']):['XS','S','M','L','XL','XXL'],
    imageId:firstImage+row*4+column,
  }))));
}
export const attire:EditItem[] = [
  ...originalAttire,
  ...expandWardrobe('women',womenStyles,['Ivory','Espresso','Midnight','Garnet'],68),
  ...expandWardrobe('men',menStyles,['Ivory','Espresso','Midnight','Olive'],100),
];
