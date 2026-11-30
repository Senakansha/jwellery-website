const accents = [
  {name:'Pearl',detail:'ivory pearl accents',material:'Gold, Kundan & Pearls'},
  {name:'Emerald',detail:'emerald-green stone accents',material:'Gold, Kundan & Coloured Stones'},
  {name:'Ruby',detail:'ruby-red stone accents',material:'Gold, Kundan & Coloured Stones'},
  {name:'Rose',detail:'rose-pink stone accents',material:'Gold, Kundan & Coloured Stones'},
] as const;

const families = [
  {category:'Chokers',names:['Mehrab','Aabha'],form:['An arched collar that sits close to the neckline','A scalloped choker with a softly curved profile'],price:64900,weight:22.4},
  {category:'Haars',names:['Rajwada','Kanak'],form:['A long necklace with a broad ornamental centre','A layered haar with graduated gold-framed stations'],price:89900,weight:34.6},
  {category:'Jhumkas',names:['Mayuri','Rasika'],form:['Bell-shaped earrings beneath floral studs','Tiered jhumkas with a broader dome and beaded edge'],price:26900,weight:9.9},
  {category:'Chandbalis',names:['Chandrika','Tarini'],form:['Open crescents suspended beneath stone-set studs','Fuller crescent drops with a tapered stone border'],price:29900,weight:10.8},
  {category:'Bangles',names:['Kavya','Vasudha'],form:['A slim pair of bangles edged with repeating stone settings','A broad pair of bangles with a closely worked gold border'],price:46900,weight:17.2,sizes:['2.4','2.6','2.8']},
  {category:'Bracelets',names:['Leher','Suhani'],form:['A flexible bracelet with linked floral stone settings','A row of elongated links shaped to follow the wrist'],price:32900,weight:11.7,sizes:['16 cm','17 cm','18 cm']},
  {category:'Maang Tikkas',names:['Bindiya','Aarshvi'],form:['A finely linked parting chain with a rounded forehead pendant','A single-chain tikka finished with a drop-shaped centrepiece'],price:17900,weight:5.6},
  {category:'Passas',names:['Jashn','Naaz'],form:['A fan-shaped side headpiece with curved pearl drapes','A layered side ornament with a domed top and sweeping strands'],price:26900,weight:8.9},
  {category:'Bridal Sets',names:['Aangan','Saanjh'],form:['A wedding necklace and matching earrings with a pronounced central setting','A coordinated bridal set with an ornate collar and matching drops'],price:124900,weight:48.5},
  {category:'Pendants',names:['Aarini','Deepa'],form:['A compact Kundan pendant on a slender chain','A pendant with a curved gold frame and one prominent central stone'],price:18900,weight:6.1},
  {category:'Cocktail Rings',names:['Gulnaar','Niyati'],form:['A raised cluster of stones on a polished band','A wide stone-set face framed by a neat gold border'],price:20900,weight:5.9,sizes:['10','12','14','16','18']},
  {category:'Naths',names:['Shagun','Ruhani'],form:['A slim bridal nose hoop with a delicate gold chain','A wider circular nath finished with a stone-set accent and chain'],price:21900,weight:6.2},
  {category:'Hathphools',names:['Mehndi','Pankhuri'],form:['A hand ornament with a central motif linking ring and wrist','A hand chain with an ornamental centre and a sculpted wrist setting'],price:35900,weight:13.5,sizes:['16 cm','17 cm','18 cm']},
  {category:'Anklets',names:['Payal','Jhanak'],form:['A light anklet with closely spaced dangling accents','A gold anklet with a more pronounced line of ornamental drops'],price:31900,weight:10.4,sizes:['22 cm','24 cm','26 cm']},
];

const pieceNames:Record<string,string>={
  Chokers:'Choker',Haars:'Haar',Jhumkas:'Jhumkas',Chandbalis:'Chandbalis',Bangles:'Bangles',
  Bracelets:'Bracelet','Maang Tikkas':'Maang Tikka',Passas:'Passa','Bridal Sets':'Bridal Set',
  Pendants:'Pendant','Cocktail Rings':'Cocktail Ring',Naths:'Nath',Hathphools:'Hathphool',Anklets:'Anklet',
};

export const kundanDesigns = families.flatMap((family, familyIndex)=>
  family.names.flatMap((style, styleIndex)=>
    accents.map((accent, accentIndex)=>{
      const index=familyIndex*8+styleIndex*4+accentIndex;
      return {
        index,name:style+' '+accent.name+' Kundan '+pieceNames[family.category],category:family.category,material:accent.material,
        description:family.form[styleIndex]+', finished with '+accent.detail+'.',
        price:family.price+styleIndex*3200+accentIndex*750,
        weight:(family.weight+styleIndex*1.2+accentIndex*.24).toFixed(1)+' g',
        sizes:family.sizes??[],
      };
    })
  )
);
