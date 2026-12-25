import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {money,products} from './data';
import {SectionTitle} from './ui';

const looks = [
  {title:'Black tie, Indian gold',occasion:'Evening',department:'women',image:'nocturne',alt:'Black column gown styled with pearl Kundan earrings',pieces:[52,228]},
  {title:'Champagne and temple gold',occasion:'Wedding guest',department:'women',image:'solstice',alt:'Champagne wrap dress styled with a temple necklace',pieces:[56,196]},
  {title:'Midnight silk',occasion:'Festive',department:'men',image:'nuit',alt:'Midnight silk kurta styled with a gold signet ring',pieces:[65,44]},
] as const;

export function DressWall({department}:{department?:'women'|'men'}){
  const entries=department?looks.filter(look=>look.department===department):looks;
  return <section className="dress-wall section" aria-label="Shop the look">
    <div className="container">
      <SectionTitle overline="Occasionwear & jewellery" title="Shop the Look">Explore dresses and tailoring styled with Indian gold and Kundan.</SectionTitle>
      <div className={entries.length===1?'dress-wall-grid single-look':'dress-wall-grid'}>
        {entries.map(look=><article className="look-card" key={look.image}>
          <img className="look-photo" src={'/images/look-'+look.image+'.jpg'} alt={look.alt} loading="lazy" width={512} height={720}/>
          <div className="look-details">
            <p className="eyebrow">{look.occasion}</p><h3>{look.title}</h3>
            {look.pieces.map(id=>{
              const product=products.find(item=>item.id===id)!;
              return <Link className="look-piece" key={id} to={'/product/'+product.slug}>
                <img src={product.images[0]} alt="" width={44} height={44} loading="lazy"/>
                <span>{product.name}<small>{money(product.price)}</small></span><ArrowUpRight size={15} aria-hidden="true"/>
              </Link>;
            })}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
