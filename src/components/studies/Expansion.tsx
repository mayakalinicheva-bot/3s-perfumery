import { HandNote } from './HandNote';
import { doctrine } from '../../data/doctrine.en';
import s from './Expansion.module.css';

function Photo({name, alt}: {name:string; alt:string}) {
  const src = '/studies/archive/' + name + '.webp';
  return <a href={src}><img src={src} alt={alt} loading="lazy" decoding="async" /></a>;
}

const dots = [2,4,5,6,7,6,5,4,2].flatMap((count,row) =>
  Array.from({length:count},(_,col) => <circle key={row+'-'+col} cx={50+(col-(count-1)/2)*11} cy={19+row*7.7} r="3.8"/>));

export function Archive() {
  return <div className={s.archive}>
    <div className={s.transition}><Photo name="pair" alt="Two rectangular tablet pairs" /><Photo name="sandwich" alt="Hands bringing a sandwich to the mouth" /></div>
    <aside className={s.note}><HandNote text="wanted / acquired / forgotten"/></aside>
    <div className={s.collection}><Photo name="collection" alt="Colour archive of decorative tablets" /><Photo name="blue" alt="One blue tablet above two white tablets" /><Photo name="sequence" alt="Vertical sequence of paired surfaces" /></div>
    <div className={s.comparisons}><Photo name="gold" alt="Gold and orange surfaces, front and back" /><Photo name="comparison" alt="Enlarged tablet beside comparative pairs" /></div>
    <div className={s.diptych}>{[['table','After the meal','Traces remain on the table after appetite has passed.'],['bags','Things carried','An accumulation moves from one place to another.']].map(([name,title,copy],i)=><figure key={name}><Photo name={name} alt={title}/><figcaption>{title}</figcaption><p>{copy}</p><small>0{i+1}</small></figure>)}</div>
    <div className={s.pause}><h3>Where did the choice happen?</h3><Photo name="cake" alt="A monochrome face pressed into coloured cake and cream"/><p>the gesture<br/>　the same gesture</p></div>
    <svg className={s.mask} viewBox="0 0 200 100" role="img" aria-label="One cake portrait seen through circular windows and behind matching cyan dots">
      <defs><mask id="cake-windows"><rect width="100" height="100" fill="white"/><g fill="black">{dots}</g></mask></defs>
      {[0,100].map(x=><g key={x} transform={'translate('+x+' 0)'}><image href="/studies/archive/cake.webp" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>{x===0?<rect width="100" height="100" fill="#00E1FF" mask="url(#cake-windows)"/>:<g fill="#00E1FF">{dots}</g>}</g>)}
    </svg>
    <aside className={s.note}><HandNote text="received is not understood."/></aside>
    <div className={s.figure}><Photo name="figure" alt="Cyan-coated figure with white reflections"/><div><Photo name="candy" alt="Detail of a candy surface"/><aside className={s.note}><HandNote text="the object stays. the pleasure moves on."/></aside></div></div>
    <div className={s.final}><Photo name="poster" alt="Consumption poster with paired mouths and fields of fuchsia and cyan"/><div><Photo name="memory" alt="Fragment of a distorted colour image"/><aside className={s.note}><HandNote text="a fragment retained, a context lost."/></aside></div></div>
  </div>;
}

export function Doctrine() {
  return <section className={s.doctrine} aria-labelledby="doctrine"><h2 id="doctrine">The Doctrine</h2>
    {doctrine.map((chapter,i)=><article key={chapter.id} id={chapter.id}><header><small>0{i+1}</small><h3>{chapter.title}</h3><p>{chapter.deck}</p></header><div>{chapter.paragraphs.map(line=><p key={line}>{line}</p>)}</div></article>)}
    <a href="#objects-of-desire">View fragrances →</a></section>;
}
