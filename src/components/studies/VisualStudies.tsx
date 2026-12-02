import { chapters } from '../../data/studies.en';
import s from './VisualStudies.module.css';

const artwork = {
  noise: 'Information Noise — cyan lettering, fine multicolour lines and fragmented faces',
  mouth: 'Consumption Without Consent — two studies of a retracted mouth on fuchsia',
  sin: 'The Third Sin — inverted magenta portrait with cyan type',
};

function Plate({ work, className, detail = false }: {
  work: keyof typeof artwork; className: string; detail?: boolean;
}) {
  return <a className={s.plate + ' ' + className} href={'/studies/' + work + '.png'}
    aria-label={'Open original artwork: ' + artwork[work]}>
    <img loading="lazy" decoding="async" src={'/studies/' + work + '.webp'}
      width={1440} height={1920} alt={(detail ? 'Detail of ' : '') + artwork[work]} />
  </a>;
}

function Reading({ index }: { index: number }) {
  const chapter = chapters[index];
  return <details className={s.reading}>
    <summary><span>0{index + 1}</span>{chapter.title}</summary>
    <div className={s.essay}>
      <p><strong>{chapter.deck.toUpperCase()}</strong></p>
      {chapter.paragraphs.map(p => <p key={p}>{p}</p>)}
    </div>
  </details>;
}

export default function VisualStudies() {
  return <section id="visual-studies" className={s.canvas} aria-labelledby="studies-title">
    <div className={s.opening}>
      <div className={s.mast}><h2 id="studies-title">Visual Studies</h2>
        <p>{chapters[0].deck}</p></div>
      <div className={s.intro}><p>{chapters[0].paragraphs[0]}</p><p>{chapters[0].paragraphs[1]}</p>
        <p>{chapters[0].paragraphs[2]}</p></div>
      <Plate work="noise" className={s.smallPoster} />
      <Plate work="mouth" className={s.strip} detail />
      <Plate work="noise" className={s.eye} detail />
      <Plate work="sin" className={s.dominant} />
    </div>
    <Reading index={0} />
    <div className={s.montage}>
      <div className={s.bait}><h3>The colour<br/>is the bait.</h3><p>{chapters[1].paragraphs[5]}</p></div>
      <Plate work="mouth" className={s.lips} detail />
      <div className={s.system}><h3>An open system.<br/>No filter.</h3><p>{chapters[2].paragraphs[1]}</p></div>
      <Plate work="noise" className={s.lines} detail />
      <Plate work="sin" className={s.face} detail />
      <div className={s.consent}><h3>Consumption<br/>without consent.</h3><p>{chapters[2].paragraphs[3]}</p></div>
      <Plate work="mouth" className={s.cold} detail />
      <Plate work="sin" className={s.teeth} detail />
      <div className={s.input}><h3>More input.<br/>Less retention.</h3></div>
    </div>
    <div className={s.midReadings}><Reading index={1}/><Reading index={2}/></div>
    <div className={s.closing}>
      <Plate work="mouth" className={s.lastPoster}/>
      <div className={s.columns}>
        <div><h3>Everything enters.<br/>Nothing stays.</h3><p>{chapters[3].paragraphs[3]}</p>
        <p>{chapters[3].paragraphs[8]}</p><p>{chapters[3].paragraphs[10]}</p>
        <p>{chapters[3].paragraphs[11]}</p><p>{chapters[3].paragraphs[12]}</p></div>
        <div><p>{chapters[4].paragraphs[0]}</p><p>{chapters[4].paragraphs[2]}</p>
        <Plate work="noise" className={s.mini} detail /><p>{chapters[4].paragraphs[4]}</p>
        <p>{chapters[4].paragraphs[8]}</p><p>{chapters[4].paragraphs[10]}</p></div>
      </div>
    </div>
    <div className={s.end}><Reading index={3}/><Reading index={4}/>
      <a className={s.catalogLink} href="#objects-of-desire">View fragrances →</a>
    </div>
  </section>;
}
