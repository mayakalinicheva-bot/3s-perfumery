import { Continuation } from './Expansion';
import { chapters } from '../../data/studies.en';
import s from './VisualStudies.module.css';

const works = { sin: 'The Third Sin', noise: 'Information Noise', mouth: 'Consumption Without Consent' };

function Plate({ work, frame, detail }: { work: keyof typeof works; frame: string; detail: string }) {
  return <a className={s.plate + ' ' + frame} href={'/studies/' + work + '.png'} aria-label={'Open ' + works[work] + ' — ' + detail}>
    <span data-plate-surface><img loading="lazy" decoding="async" src={'/studies/' + work + '.webp'} width="1440" height="1920" alt={detail} /></span>
  </a>;
}

export default function VisualStudies() {
  return <><section id="visual-studies" aria-labelledby="studies-title" className={s.canvas}>
    <div className={s.opening}>
      <div className={s.mast}><h2 id="studies-title">Visual Studies</h2></div>
      <p className={s.runner}>Suffocation. One more object to consume.</p>
      <Plate work="sin" frame={s.poster} detail="Inverted face in magenta with a cyan imprint" />
      <Plate work="noise" frame={s.hero} detail="Cyan letterforms and fragments of a face" />
      <Plate work="mouth" frame={s.sliver} detail="Mint lips at the edge of a steel retractor" />
      <Plate work="noise" frame={s.eye} detail="An eye from the cyan collage" />
      <article className={s.intro}><h3>01 / {chapters.sin.title}</h3>
        <p><strong>{chapters.sin.thesis}</strong></p><p>{chapters.sin.body}</p></article>
    </div>
    <div className={s.contactStrip}>
      <p>THE OBJECT.<br/>THE IMPULSE.</p>
      <img src="/studies/archive/cake.webp" alt="A face pressed into a cake, in monochrome" loading="lazy"/>
      <img src="/studies/archive/memory.webp" alt="A distorted fragment of colour" loading="lazy"/>
      <img src="/studies/archive/table.webp" alt="The table after the meal" loading="lazy"/>
      <span>01.1 / Looking becomes reaching.</span>
    </div>
    <div className={s.montage}>
      <Plate work="mouth" frame={s.lips} detail="Colour study of the upper lip" />
      <Plate work="sin" frame={s.inset} detail="Monochrome dental inset" />
      <Plate work="noise" frame={s.lines} detail="Multicolour paths through the cyan numeral" />
      <Plate work="sin" frame={s.face} detail="An inverted eye beneath transparent marks" />
      <Plate work="mouth" frame={s.cold} detail="Second mouth study in blue" />
      <Plate work="noise" frame={s.eyes} detail="Paired eyes from the photographic fragment" />
      <Plate work="sin" frame={s.lid} detail="Detail of the magenta eyelid" />
      <Plate work="noise" frame={s.specimen} detail="Detail of the repeated mouth behind two cyan bars" />
      <p className={s.repeatNote}>02.1 / The pleasure fades. The gesture of reaching for more persists.</p>
      <p className={s.memoryNote}>04.1 / A saved image records the encounter. Its meaning takes longer to form.</p>
      <h3 className={s.bait}>The colour<br/>is the bait.</h3>
      <article className={s.colour}><h4>02 / {chapters.colour.title}</h4><p>{chapters.colour.body}</p></article>
      <h3 className={s.open}>An open system.<br/>No filter.</h3>
      <article className={s.mouthText}><h4>03 / {chapters.mouth.title}</h4><p>{chapters.mouth.body}</p></article>
      <p className={s.desire}>Desire is<br/>automatic.</p>
      <p className={s.consent}>Consumption<br/>without consent.</p>
      <p className={s.enough}>How much<br/>is enough?</p>
      <p className={s.enters}>Everything enters.</p>
      <p className={s.retention}>More input.<br/>Less retention.</p>
      <figure className={s.interruption}><img src="/studies/archive/memory.webp" alt="Colour interruption inside the visual study" loading="lazy"/><figcaption>02.2 / Another image arrives.</figcaption></figure>
    </div>
    <div className={s.extendedMontage}>
      <figure className={s.cakeStudy}><img src="/studies/archive/cake.webp" alt="The gesture of excess, photographed in monochrome" loading="lazy"/><figcaption>05 / The gesture. Pleasure leaves a trace.</figcaption></figure>
      <p className={s.traceStatement}>PLEASURE<br/>LEAVES<br/>A TRACE.</p>
      <Plate work="noise" frame={s.threadStudy} detail="Cyan paths continuing through the visual study"/>
      <figure className={s.tableStudy}><img src="/studies/archive/table.webp" alt="Objects and remains on a table after a meal" loading="lazy"/><figcaption>05.1 / The remainder outlives the encounter.</figcaption></figure>
      <p className={s.traceCopy}>A surface records what attention has already left behind. The next object is waiting.</p>
      <figure className={s.bagsStudy}><img src="/studies/archive/bags.webp" alt="A domestic scene filled with shopping bags" loading="lazy"/><figcaption>06 / Acquired. Carried. Kept.</figcaption></figure>
      <Plate work="sin" frame={s.eyeStudy} detail="Magenta eye as a fragment of remembered desire"/>
      <p className={s.nextStatement}>ONE MORE.<br/>THEN<br/>ONE MORE.</p>
      <figure className={s.fragmentStudy}><img src="/studies/archive/memory.webp" alt="A fragment retained without its context" loading="lazy"/><figcaption>06.1 / A fragment retained, a context lost.</figcaption></figure>
      <p className={s.archiveNote}>The object stays.<br/>The pleasure moves on.</p>
    </div>
    <div className={s.closing}>
      <Plate work="mouth" frame={s.last} detail="Double exposure of the mouth held open by chrome" />
      <article className={s.noise}><h3>04 / {chapters.noise.title}</h3><p>{chapters.noise.body}</p></article>
      <article className={s.object}><h3>05 / {chapters.objects.title}</h3><p>{chapters.objects.thesis}</p><p>{chapters.objects.body}</p>
        </article>
      <Plate work="noise" frame={s.glyph} detail="Coloured coil from the white composition" />
      <Plate work="noise" frame={s.letter} detail="Lower curve of the cyan letter S" />
    </div>
    <Continuation />
  </section></>;
}
