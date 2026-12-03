import { doctrine } from '../../data/doctrine.en';
import { Tilt } from '../Tilt';
import s from './Expansion.module.css';

function Photo({name,alt,move=false}:{name:string;alt:string;move?:boolean}) {
  const src=name.startsWith('/')?name:'/studies/archive/'+name+'.webp';
  const img=<img src={src} alt={alt} loading="lazy"/>;
  return <a href={src}>{move?<Tilt>{img}</Tilt>:img}</a>;
}
function Copy({index,start=0,end}:{index:number;start?:number;end?:number}){
  return <div className={s.copy}>{doctrine[index].paragraphs.slice(start,end).map(line=><p key={line}>{line}</p>)}</div>;
}

export function Doctrine(){
  return <section aria-label="The Doctrine" className={s.editorial}>
    <article id={doctrine[0].id} className={s.lead}>
      <small>01 / THE DOCTRINE</small>
      <div className={s.title}><b aria-label="3S">3S</b><h2>THE<br/>THIRD<br/>SIN</h2><Photo name="mouth-detail" alt="Monochrome detail of lips held open"/></div>
      <p>{doctrine[0].deck}</p><Copy index={0} end={-1}/><h3>HOW MUCH<br/>IS ENOUGH?</h3>
    </article>
    <article id={doctrine[1].id} className={s.cycle}><small>02 / THE CONSUMPTION CYCLE</small>
      <div>{['Attention','Desire','Acquisition','Repeat'].map((word,i)=><figure key={word}><figcaption>{word}.</figcaption>{i===1?<span className={s.cleanCandy}><Photo name="candy" alt="Glossy sweet" move/></span>:<Photo name={['blue-detail','','/images/pink.webp','blue-detail'][i]} alt={['Blue tablet','','Pink fragrance bottle','The tablet returns: repetition'][i]} move/>}</figure>)}</div><Copy index={1}/></article>
    <article id={doctrine[2].id} className={s.pressure}><Photo name="mouth-detail" alt="The mouth held open by metal"/><div><small>03 / SUFFOCATION</small><h3>AN OPEN SYSTEM.<br/>NO FILTER.</h3><Copy index={2}/></div></article>
    <article id={doctrine[3].id} className={s.memory}><div><Photo name="memory" alt="Colour distortion"/></div><header><small>04 / INFORMATION NOISE</small><h3>{doctrine[3].deck}</h3></header><Copy index={3}/></article>
    <article id={doctrine[4].id} className={s.desire}><Photo name="/images/lavender.webp" alt="Lavender bottle"/><div><small>05 / OBJECTS OF DESIRE</small><h3>{doctrine[4].deck}</h3><Copy index={4}/><a href="#objects-of-desire">View fragrances →</a></div></article>
  </section>;
}

export function Continuation(){
  return <div className={s.editorial}>
    <div className={s.double}><Photo name="mouth-detail" alt="A monochrome fragment of the open mouth"/><div><h3>DOUBLE /<br/>TROUBLE.</h3><p>Repetition renews the visual promise.</p></div><Photo name="blue-detail" alt="Blue tablet detail" move/></div>
    <div className={s.diptych}>{[['cake','The gesture','A face presses into the cake.'],['table','The remainder','What remains after the meal records the gesture.']].map(([name,title,copy],i)=><figure key={name}><Photo name={name} alt={title}/><figcaption>{title}</figcaption><p>{copy}</p><small>0{i+1}</small></figure>)}</div>
    <h3 className={s.choice}>WHERE DID THE<br/>CHOICE HAPPEN?</h3>
    <div className={s.pause}><small>The gesture</small><Photo name="cake" alt="Fragment of the monochrome cake photograph"/><p>Received.<br/>　Retained.</p></div>
    <div className={s.poster}><figure><Photo name="poster" alt="Original two-mouth poster"/><figcaption className={s.posterCaption}>3S / THE THIRD SIN<br/>ONE MORE OBJECT TO CONSUME.<br/><br/>EVERYTHING ENTERS.<br/>HOW MUCH IS ENOUGH?</figcaption></figure><div><small>03 / The Mouth</small><h3>AN OPEN SYSTEM.<br/>NO FILTER.</h3><p>The retractor holds the boundary open.</p></div></div>
  </div>;
}

export function Archive(){
  return <section id="consumption-archive" className={s.editorial}><h2>Consumption Archive</h2>
    <div className={s.curatedCollection}>
      <header><small>01 / A visual inventory</small><h3>MANY FORMS.<br/>ONE IMPULSE.</h3><p>Colour catches the eye. A repeated shape keeps it moving.</p></header>
      <figure className={s.denseSpecimens}><Photo name="collection-detail" alt="A curated grid of small decorative tablets"/><figcaption>01.1 / Shape, surface, repetition.</figcaption></figure>
      <figure className={s.surfaceSpecimens}><Photo name="sequence" alt="Four colours of paired shield-shaped tablet surfaces"/><figcaption>01.2 / One shape. Four surfaces.</figcaption></figure>
      <p className={s.inventoryNote}>A shape repeats.<br/>The surface changes.</p>
    </div>
    <div className={s.curatedComparison}><div><small>02 / Comparison</small><h3>THE COLOUR<br/>IS THE BAIT.</h3><p>Appearance invites attention.<br/>It does not explain what is inside.</p></div><figure><Photo name="blue" alt="One blue tablet with a pair of white tablets" move/><figcaption>02.1 / Blue / White</figcaption></figure></div>
    <div className={s.accumulation}><figure><Photo name="bags" alt="Domestic scene with shopping bags"/><figcaption>ACQUIRED.</figcaption></figure><div><small>03 / Accumulation</small><h3>WHAT<br/>STAYS?</h3><p>Things are carried home.<br/>Desire moves on.</p></div></div>
  </section>;
}
const dots=[2,4,5,6,7,6,5,4,2].flatMap((count,row)=>Array.from({length:count},(_,i)=><circle key={row+'-'+i} cx={50+(i-(count-1)/2)*10.5} cy={19+row*7.7} r="3.8"/>));
export function Experiments(){
  return <section id="experiments" className={s.editorial}><h2>Experiments</h2><div className={s.mask} data-tilt-pair>{['Received','Retained'].map((title,i)=><figure key={title}><svg role="img" aria-label={title+' — masked cake portrait'} viewBox="0 0 100 100">{!i&&<defs><mask id="cake-windows"><rect width="100" height="100" fill="white"/><g fill="black">{dots}</g></mask></defs>}<image href="/studies/archive/cake.webp" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>{i?<g fill="#00E1FF">{dots}</g>:<rect width="100" height="100" fill="#00E1FF" mask="url(#cake-windows)"/>}</svg><figcaption>{title}</figcaption></figure>)}</div></section>;
}
