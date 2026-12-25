import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {SectionTitle} from './ui';

const pieces = [
  {image:'necklaces',category:'Necklaces',route:'/collections/necklaces',title:'Jasmine Bud Necklace, Tamil Nadu and Kerala',credit:'The Metropolitan Museum of Art · CC0',source:'MET_DT6630.jpg'},
  {image:'earrings',category:'Earrings',route:'/collections/earrings',title:'Historical South Asian gold jhumkas',credit:'The Metropolitan Museum of Art · CC0',source:'Golden_jhumka_earrings.jpg'},
  {image:'bangles',category:'Bangles',route:'/shop?category=Bangles',title:'Nineteenth-century Indian gold bangle with a glass setting',credit:'Cooper Hewitt, Smithsonian Design Museum · Public domain',source:'Bangle_(India),_19th_century_(CH_18394885).jpg'},
  {image:'rings',category:'Rings',route:'/collections/rings',title:'Eighteenth-century Mughal gold ring with rubies and enamel',credit:'Cleveland Museum of Art · CC0',source:'Ring,_Mughal_India,_18th_century.jpg'},
];

export function GoldArchive(){
  return <section className="jewel-edits section" id="gold-by-category">
    <div className="container">
      <SectionTitle overline="From Indian jewellery collections" title="Gold by Category">Photographs of historic pieces introduce each category. Shop links lead to the Maison Avelore demo catalogue.</SectionTitle>
      <div className="jewel-edit-grid gold-archive">
        {pieces.map(piece=><article key={piece.image}>
          <Link className="category-card" to={piece.route} aria-label={'Shop '+piece.category}>
            <div><img src={'/images/archive-'+piece.image+'.jpg'} loading="lazy" alt={piece.title}/></div>
            <span>{piece.category}<ArrowUpRight size={15} aria-hidden="true"/></span>
          </Link>
          <a className="archive-credit" href={'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(piece.source)} target="_blank" rel="noreferrer">{piece.credit}</a>
        </article>)}
      </div>
    </div>
  </section>;
}
