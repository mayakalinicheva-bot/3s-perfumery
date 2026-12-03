// Single-line pen strokes for the marginal annotations, in a six-unit letter cell.
const letters: Record<string,string> = {
 a:'M5 4Q1 2 1 6T5 5L5 8', b:'M1 8L2 0L1 6Q4 2 5 5T1 8',
 c:'M5 4Q2 2 1 6T5 7', d:'M5 4Q1 2 1 6T5 5L6 0L5 8',
 e:'M1 6Q6 6 5 4T1 5Q0 10 5 7', f:'M1 11L3 2Q4 -1 6 1M0 5L5 4',
 g:'M5 4Q1 2 1 6T5 5L4 10Q3 13 0 10', h:'M1 8L2 0L1 7Q5 0 5 5L5 8',
 i:'M3 4L2 8M3 1L3.2 1', j:'M4 4L3 10Q2 13 0 10M4 1L4.2 1',
 k:'M1 8L2 0M5 3L2 6L5 8', l:'M2 0L1 7Q1 9 4 7',
 m:'M0 8L1 4L1 7Q4 1 3 7Q6 1 6 6L6 8', n:'M1 8L2 4L1 7Q6 0 5 6L5 8',
 o:'M4 4Q1 2 1 6T5 6Q6 3 3 4', p:'M1 11L2 4L1 6Q5 1 5 5T2 8',
 q:'M5 4Q1 2 1 6T5 5L4 11', r:'M1 8L2 4L1 7Q4 2 6 4',
 s:'M5 4Q1 2 2 5L4 6Q6 9 1 8', t:'M3 1L2 7Q2 9 5 7M0 5L5 4',
 u:'M2 4Q-1 12 5 5L5 4L5 8', v:'M1 4L2 8Q5 6 5 3',
 w:'M0 4L1 8L3 5L4 8L6 4', x:'M1 4L5 8M5 4L1 8',
 y:'M1 4Q0 11 5 5L4 10Q3 13 0 10', '.':'M2 8L2.3 8', ',':'M2 8L1 10', '/':'M1 9L5 1'
};
export function HandNote({text}:{text:string}) {
  return <svg viewBox={'-2 -2 '+(text.length*7+4)+' 16'} role="img" aria-label={text}>
    <g fill="none" stroke="currentColor" strokeWidth=".85" strokeLinecap="round" strokeLinejoin="round">
      {Array.from(text,(letter,i)=><path key={i} d={letters[letter]} transform={'translate('+i*7+' '+Math.sin(i)*.45+') skewX(-8)'}/>)}
    </g></svg>;
}
