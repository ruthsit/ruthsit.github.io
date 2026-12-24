/* Editable portfolio copy. One idea per line: if it can't be read in five seconds, it doesn't go here. */
window.CASES = [
  { id: 'ent', cut: 0, tag: 'Entertainment', show: 'Call Her Daddy', guest: 'Kim Kardashian', acc: '#ff5fa2',
    lede: 'Everyone already has an opinion about Kim. I look for the moment she answers it.',
    clips: [
      { src: 'chd-2', title: 'Kim Kardashian on the Kardashian curse', kicker: 'Call Her Daddy', why: 'A myth the internet still argues about, and a host who pushes back on camera.' },
      { src: 'chd-1', title: 'Kim Kardashian on ‘kidnapping’ her kids from Kanye West', kicker: 'Call Her Daddy', why: 'The quote marks say accusation, not fact. The clip is her side of it.' }
    ] },
  { id: 'news', tag: 'News', show: 'The Economist', guest: 'Elon Musk', acc: '#e3120b',
    lede: 'AI is abstract until it’s your job. I look for the line that makes it personal, and I never cut it into a different meaning.',
    clips: [
      { src: 'econ-1', title: 'Elon Musk says your degree won’t beat AI', kicker: 'AI and jobs', why: '“AI and jobs” is a topic. “Your degree” is personal. It closes on tomatoes, so people have something to argue with.' },
      { src: 'econ-2', title: 'Elon Musk mocks Claude’s boss', kicker: 'AI rivals', why: '“Mocks” promises a fight. It opens with praise, so you stay for the turn.' }
    ] },
  { id: 'sport', tag: 'Sport', show: 'Huberman Lab', guest: 'Tony Hawk', acc: '#5fd0c5',
    lede: 'Everyone knows the tricks. I went for what they cost, and why he still can’t stop.',
    clips: [
      { src: 'hawk-1', title: 'Tony Hawk on the skaters who partied their skills away', kicker: 'Huberman Lab', why: 'Advice about discipline can sound like a lecture. So the clip ends on him at 55, still skating for a living, and the advice proves itself.' },
      { src: 'hawk-2', title: 'Tony Hawk on the talk with his wife after breaking his femur', kicker: 'Huberman Lab', why: 'The story could end at the broken femur. I let it run to the talk with his wife, because by then you understand them both.' }
    ] },
  { id: 'books', tag: 'Books', show: 'Service95', guest: 'Patti Smith with Dua Lipa', acc: '#d8d2c4',
    lede: 'Readers don’t need speed. I leave the silences in and open on a true line that sounds wrong.',
    clips: [
      { src: 's95-1', title: 'Patti Smith didn’t pray for her ex-lover to live.', kicker: 'Service95', why: 'You expect the opposite, so you stay for the reason. It’s about loss, and it takes its time.' },
      { src: 's95-2', title: 'Patti Smith told Dua Lipa she loved having tuberculosis.', kicker: 'Service95', why: 'It sounds absurd until she explains it: a sick kid gets to read.' }
    ] }
];

/* Psychology clip: a = start, b = end, in seconds */
window.PSY_BEATS = [
  { a: 0, b: 5.3, l: 'Hook', n: 'Captions land word by word. He provokes before you know who he is.' },
  { a: 5.3, b: 23.3, l: 'Argument', n: 'Tight on his face, one clean line of text.' },
  { a: 23.3, b: 29.1, l: 'Case', n: 'Wide again for the story of the grandson.' },
  { a: 29.1, b: 34.6, l: 'Question', n: 'Back in close when the family asks.' },
  { a: 34.6, b: 37.1, l: 'Verdict', n: '“You’re part of the problem.” And out.' }
];

/* Long-form: one player, three films. ch = [second, on-screen chapter title] */
window.FILMS = [
  { id: 'polar', t: 'La Polar', len: '16:42', acc: '#ff6b6b', src: 'media/polar.mp4', img: 'posters/polar.jpg', th: 'posters/polar.jpg',
    big: '10,476', cap: 'views on YouTube, on a channel with 1.3K subscribers', yt: 'https://www.youtube.com/watch?v=eRl3iWdZ-Ds',
    line: 'A Chilean store rewrote a million people’s debts. Nobody had signed.',
    ch: [[0, 'Cold open'], [31, 'El día que la bolsa de Santiago tembló'], [143, 'La tienda del barrio que quiso ser banco'], [253, 'El mecanismo que nadie debía ver'], [378, 'Los ejecutivos que vendieron antes de que todo cayera'], [490, 'Los 123 reclamos que derrumbaron un imperio'], [601, 'El sistema que falló antes que la empresa'], [717, 'La justicia que no llegó completamente'], [843, 'La empresa que sobrevivió a su propio fraude'], [953, 'Final']] },
  { id: 'santander', t: 'Banco Santander', len: '17:52', acc: '#c7a3ff', src: 'media/santander.mp4', img: 'posters/santander.jpg', th: 'posters/santander.jpg',
    big: '167 years', cap: 'told in 18 minutes',
    line: 'The port-town bank nobody took seriously, until it bought Spain’s biggest scandal.',
    ch: [[0, 'Cold open'], [23, 'El banco regional que nadie tomaba en serio'], [169, 'La Supercuenta que sacudió España'], [283, 'El día de los inocentes que nadie olvidó'], [393, 'La oferta escrita a mano que lo cambió todo'], [519, 'Latinoamérica y la apuesta que nadie más hizo'], [647, 'Las crisis que fortaleció en lugar de destruir'], [775, 'Ana Botín y el banco del siglo XXI'], [889, 'Los números de 2024 a 2025 y el legado'], [1021, 'Final']] },
  { id: 'ia', t: 'Facebook', len: '16:10', acc: '#8b7cff', src: 'media/ia-video-final.mp4', img: 'posters/ai-take-2.jpg', th: 'posters/ai-take-2.jpg',
    big: '0.03%', cap: 'what was left of the co-founder’s 34%',
    line: 'One dorm room, and the people it left behind. Scenes I directed with AI, cut together with real archive.',
    ch: [[0, 'Cold open'], [38, 'El cuarto donde todo empezó'], [154, 'Los gemelos y la idea que alguien más tenía primero'], [274, 'El mejor amigo que nadie recuerda'], [382, 'El verano que lo cambió todo'], [490, 'La dilución que nadie vio venir'], [600, 'La demanda y el silencio que lo dice todo'], [708, 'Los gemelos que no se rindieron'], [820, 'El imperio y los fantasmas que dejó atrás']] }
];

window.LOOP = [
  { k: 'Every week', t: 'I take apart the clips that are winning in each niche.' },
  { k: 'Every clip', t: 'I write several hooks, and the best one goes on screen.' },
  { k: 'Every quarter', t: 'I rewrite my playbook for each niche.' }
];
