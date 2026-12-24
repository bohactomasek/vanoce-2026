'use strict';

const recipients = {
  mamka: {
    title: 'Pro mamku',
    greeting: 'Milá mamko,',
    art: 'home',
    alt: 'Vánoční stromek s dárky u rozzářeného krbu',
    intro: [
      'letos ti Ježíšek připravil něco trochu jiného. Tvůj vánoční dárek je zamčený a k jeho rozbalení budeš potřebovat tajné heslo.',
      'Čeká tě osm úkolů. Za každý správně splněný úkol získáš jeden znak hesla.',
      'Tak schválně, jestli se letos ke svému dárku vůbec dostaneš!'
    ],
    done: 'Zvládla jsi to!',
    congrats: 'Gratuluji! Úspěšně jsi splnila všech osm vánočních úkolů.',
    wish: [
      'děkuji ti za všechno, co pro nás děláš. Přeji ti krásné a klidné Vánoce, spoustu zdraví, radosti a mnoho dalších krásných chvil.',
      'Užij si svůj dárek!'
    ]
  },
  tatka: {
    title: 'Pro taťku',
    greeting: 'Milý taťko,',
    art: 'ship',
    alt: 'Vánočně osvětlená loď na hladině pod zasněženými horami',
    intro: [
      'i když letos trávíš Vánoce na lodi a nemůžeš být s námi, Ježíšek na tebe nezapomněl.',
      'Tvůj vánoční dárek je zamčený a k jeho rozbalení budeš potřebovat tajné heslo.',
      'Čeká tě osm úkolů. Za každý správně splněný úkol získáš jeden znak hesla.',
      'Tak schválně, kapitáne, jestli najdeš správný kurz ke svému dárku!'
    ],
    done: 'Zvládl jsi to!',
    congrats: 'Gratuluji! Úspěšně jsi splnil všech osm vánočních úkolů.',
    wish: [
      'i když letos nemůžeme být o Vánocích všichni pohromadě, myslíme na tebe.',
      'Přeji ti krásné a klidné Vánoce, hodně zdraví, štěstí a vždy bezpečný návrat domů.',
      'Užij si svůj dárek!'
    ]
  }
};

const tasks = [
  {
    title: 'Školní nešvar',
    text: 'Ve filmu Pelíšky se ve škole rozmohl takový nešvar. Jaké slovo začali žáci používat?',
    options: ['Šukat', 'Prcat', 'Souložit', 'Píchat'],
    answer: 'Prcat', hint: 'Slovo začíná na P.',
    letter: 'M', meaning: 'Miroslav'
  },
  {
    title: 'Rodinná matematika',
    text: 'Kolik let dohromady oslavili nebo ještě oslaví všichni členové naší rodiny v roce 2026?',
    numeric: true, answer: '224', hint: 'Sečti věk všech sedmi členů rodiny v roce 2026.',
    letter: 'H', meaning: 'Hana'
  },
  {
    title: 'Adventní chyták',
    text: 'Na adventním věnci hoří čtyři svíčky. Dvě z nich sfoukneš a ostatní necháš úplně dohořet. Kolik svíček ti zůstane?',
    numeric: true, answer: '2', hint: 'Co se stane se svíčkami, které nesfoukneš?',
    letter: 'M', meaning: 'Michaela'
  },
  {
    title: 'Znáš svůj domov?',
    text: 'Která řeka protéká Libochovicemi a následně se vlévá do Labe?',
    answer: 'Ohře', hint: 'Název řeky začíná na O.',
    letter: 'M', meaning: 'Martin'
  },
  {
    title: 'Ztracené písmeno',
    text: 'Ježíšek při balení dárků ztratil jedno písmeno z tajného hesla. Pozorně si prohlédni vánoční obrázek a najdi ho.',
    picture: true, answer: 'T', hint: 'Pozorně si prohlédni visačky na dárcích.',
    letter: 'T', meaning: 'Tomáš'
  },
  {
    title: 'Vánoční daň',
    text: 'Kapitán lodi přivezl domů 20 vánočních dárků. Pracovnice finančního úřadu mu ale oznámila, že musí 15 % dárků odvést jako vánoční daň. Z toho, co mu zůstalo, dal ještě dva dárky svým vnučkám.\nKolik dárků kapitánovi zůstalo?',
    numeric: true, answer: '15', hint: 'Nejdříve vypočítej 15 % z 20 dárků.',
    letter: 'M', meaning: 'Malvínka'
  },
  {
    title: 'Ježíškova přesmyčka',
    text: 'Ježíšek při pečení popletl písmena. Jaké vánoční slovo se skrývá v následující přesmyčce?',
    tiles: ['O','V','Í','C','K','U','R'],
    answer: 'Cukroví', hint: 'Peče se před Vánocemi.',
    letter: 'M', meaning: 'Marianka'
  },
  {
    title: 'Poslední vánoční tajemství',
    text: 'Ježíšek zašifroval jedno slovo pomocí pořadí písmen v abecedě. Dokážeš ho rozluštit?',
    tiles: [18,15,4,9,14,1], alphabet: true,
    answer: 'Rodina', hint: 'Každé číslo odpovídá pořadí jednoho písmene v abecedě.',
    letter: '7', meaning: 'Počet členů rodiny'
  }
];
const password = tasks.map(task => task.letter).join('');
const errors = [
  'Ježíšek kroutí hlavou!',
  'Tudy cesta k dárku nevede.',
  'Tak tohle by neprošlo ani na finančním úřadě.',
  'Kapitáne, změň kurz!',
  'Zkus to ještě jednou.',
  'Ježíšek ti zatím dárek nevydá.'
];

const icons = {
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  list: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="#16392f"/><path d="M9 11h6m-6 5h4"/>',
  restart: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h.5"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="7"/><path d="M15.5 15.5 21 21M7 10.5h7M10.5 7v7"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  heart: '<path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z"/>',
  anchor: '<circle cx="12" cy="5" r="2.4"/><path d="M12 7.5V22m-4-12h8M2 14q2 6 10 8 8-2 10-8m-20 4v-4l4 1m16 3v-4l-4 1"/>'
};
function icon(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const byId = id => document.getElementById(id);
const app = byId('app');
const year = '<div class="year"><i></i>Vánoce 2026<i></i></div>';
const title = '<h1 class="title">Tajemství <em>vánočních dárků</em></h1>';
const signature = '<p class="signature">S láskou, Tomáš.</p>';
const divider = '<span class="divider" aria-hidden="true"><i></i></span>';
const restart = '<button class="subtle" id="start-over">' + icon('restart') + 'Restartovat hru</button>';

// Obrázky necháme v paměti i pro případ výpadku před aktivací offline mezipaměti.
const pictures = {};
for (const name of ['home','ship','puzzle']) {
  const img = new Image();
  img.src = './assets/christmas-' + name + '.svg';
  pictures[name] = img;
}
byId('detail').src = pictures.puzzle.src;

let who, recipient, state, storageKey;
const memory = {};
function fresh() {
  return { phase: 'intro', index: 0, attempts: 0 };
}
function load() {
  let data = memory[storageKey];
  try { data = data || JSON.parse(localStorage.getItem(storageKey)); }
  catch { /* Úložiště může být zablokované. */ }
  if (!data || !Number.isInteger(data.index) || data.index < 0 || data.index >= tasks.length ||
      !Number.isSafeInteger(data.attempts) || data.attempts < 0 ||
      !['intro','question','solved','final'].includes(data.phase) ||
      (data.phase === 'final' && data.index !== tasks.length - 1)) return fresh();
  return data;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    delete memory[storageKey];
  }
  catch { memory[storageKey] = state; }
}

function navigate() {
  if (byId('viewer').open) byId('viewer').close();
  if (byId('restart').open) byId('restart').close();
  who = new URLSearchParams(location.search).get('pro');
  recipient = Object.prototype.hasOwnProperty.call(recipients, who) ? recipients[who] : null;
  storageKey = 'vanoce-2026:' + who;
  state = recipient ? load() : {phase:'choose'};
  render();
}
function render(unlock = false) {
  document.body.dataset.screen = state.phase;
  document.title = 'Tajemství vánočních dárků · ' + (recipient ? recipient.title : 'Vánoce 2026');
  if (state.phase === 'choose') choose();
  else if (state.phase === 'intro') intro();
  else if (state.phase === 'final') finish();
  else game(unlock);
  app.querySelectorAll('[data-picture]').forEach(placeholder => {
    const img = pictures[placeholder.dataset.picture];
    img.alt = placeholder.dataset.alt || '';
    placeholder.replaceWith(img);
  });
  if (!document.body.classList.contains('ready')) app.firstElementChild.classList.remove('enter');
  const heading = app.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
  app.querySelectorAll('a[data-page]').forEach(a => a.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (location.protocol === 'file:') return;
    event.preventDefault();
    history.pushState(null, '', a.href);
    navigate();
  }));
  if (byId('start-over')) byId('start-over').onclick = () => byId('restart').showModal();
}
function change(phase, index = state.index) {
  state = { phase, index, attempts: 0 };
  save();
  render(phase === 'solved');
}
window.addEventListener('popstate', navigate);
byId('cancel-restart').onclick = () => byId('restart').close();
byId('confirm-restart').onclick = () => {
  byId('restart').close();
  change('intro', 0);
};

function choose() {
  const cards = Object.entries(recipients).map(([id, person]) => `
    <a class="postcard" data-page href="./index.html?pro=${id}">
      <div class="scene"><span data-picture="${person.art}"></span></div>
      <span class="caption">${icon(id === 'mamka' ? 'heart' : 'anchor')}${person.title}${icon('arrow')}</span>
    </a>`).join('');
  app.innerHTML = `<section class="choice enter">
    ${year}${title}
    <p class="prompt">Pro koho je dárek?</p>
    <div class="postcards">${cards}</div>
    <footer>${signature}</footer>
  </section>`;
}
function letter(paragraphs) {
  return `<div class="letter"><h2>${recipient.greeting}</h2>
    ${paragraphs.map(p => '<p>' + p + '</p>').join('')}${signature}</div>`;
}
function intro() {
  app.innerHTML = `<section class="intro enter">
    ${year}${title}
    <div class="invite frame">
      <div class="illustration">
        <span data-picture="${recipient.art}" data-alt="${recipient.alt}"></span>
        <div class="facts">
          <span>${icon('clock')}5–10 minut</span>
          <span>${icon('list')}8 úkolů</span>
          <span>${icon('lock')}8 tajných znaků</span>
        </div>
      </div>
      <div class="message">
        ${letter(recipient.intro)}
        <button id="begin" class="primary">Zahájit vánoční dobrodružství ${icon('arrow')}</button>
      </div>
    </div>
    <a class="subtle back" data-page href="./index.html">${icon('arrow')} Zpět na výběr</a>
  </section>`;
  byId('begin').onclick = () => change('question', 0);
}

function winterSky() {
  let seed = 155;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dust = document.querySelector('.dust');
  const snow = byId('snow');
  for (let i=0; i<200; i++) {
    const flake = document.createElement('i');
    const falling = i < 38;
    const type = falling ? '' : i < 68 ? 'light' : i < 105 ? 'star' : '';
    flake.className = type;
    const x = random()*100;
    const size = type === 'light' ? 8 + random()*32 : type === 'star' ? 6 + random()*11 : 1 + random()*2.5;
    const alpha = (random()*.7+.25)*(Math.abs(x-50) < 24 ? .38 : 1);
    flake.style.cssText = `left:${x}%;width:${size}px;height:${size}px;opacity:${alpha}`;
    if (falling) {
      flake.style.animationDuration = 17 + random()*18 + 's';
      flake.style.animationDelay = -random()*34 + 's';
      snow.appendChild(flake);
    } else {
      flake.style.top = random()*100 + '%';
      dust.appendChild(flake);
    }
  }
}


function progress(done, unlock) {
  const count = state.index + Number(done);
  const percent = Math.round(count / tasks.length * 100);
  const slots = tasks.map(({letter}, i) => {
    const open = i < count;
    const animate = unlock && i === state.index;
    return `<span class="slot${open ? ' open' : ''}${animate ? ' unlock' : ''}">
      ${open ? letter : icon('lock')}
    </span>`;
  }).join('');
  return `<div class="progress">
    <div class="progress-text"><span>Úkol ${state.index + 1} z ${tasks.length}</span><span>${percent} %</span></div>
    <div class="track" role="progressbar" aria-label="Dokončení hry" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
      <div style="width:${percent}%;--from:${unlock ? state.index/count : 1}"></div>
    </div>
    <div class="slots" role="img" aria-label="Tajné heslo, získáno ${count} z ${tasks.length} znaků. ${password.slice(0,count).split('').join(', ')}">${slots}</div>
  </div>`;
}
function tiles(values) {
  return values.map(value => '<span class="tile">' + value + '</span>').join('');
}
function extras(task) {
  if (task.picture) return `<button type="button" class="puzzle" id="enlarge" aria-label="Zvětšit vánoční obrázek">
    <span data-picture="puzzle" data-alt="Vánoční pokoj se zabalenými dárky"></span>
    <span>${icon('zoom')}Zvětšit</span>
  </button>`;
  if (!task.tiles) return '';
  const row = `<div class="tiles ${task.alphabet ? 'numbers' : ''}">${tiles(task.tiles)}</div>`;
  if (!task.alphabet) return row;
  let alphabet = '';
  for (let i=0; i<26; i++) {
    alphabet += `<div><b>${String.fromCharCode(i+65)}</b><span>${i+1}</span></div>`;
  }
  return row + '<div class="alphabet" role="group" aria-label="Anglická abeceda">' + alphabet + '</div>';
}
function form(task) {
  const fields = task.options
    ? '<div class="options" role="radiogroup" aria-labelledby="question">' + task.options.map((option,i) =>
      `<label class="option"><input type="radio" name="answer" value="${option}">
      <span><b>${'ABCD'[i]}</b>${option}</span></label>`).join('') + '</div>'
    : `<input id="answer" name="answer" type="text" inputmode="${task.numeric ? 'numeric' : 'text'}" enterkeyhint="done"
       maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Tvoje odpověď" placeholder="Tvoje odpověď">`;
  return `<form id="answer-form" novalidate>
    ${fields}
    <p id="feedback" role="status"></p>
    <p id="hint" ${state.attempts < 2 ? 'hidden' : ''}><strong>Nápověda</strong> ${task.hint}</p>
    <button class="primary" type="submit">Ověřit odpověď ${icon('arrow')}</button>
  </form>`;
}
function game(unlock) {
  const task = tasks[state.index];
  const done = state.phase === 'solved';
  const action = state.index === tasks.length - 1 ? 'Odhalit tajné heslo' : 'Pokračovat na další úkol';
  const content = done
    ? `<div class="success" role="status">
         <div class="seal">${icon('check')}</div>
         <h1>Výborně!</h1>
         <p>Správná odpověď! Odemykáš znak <strong>${task.letter}</strong>.</p>
         <button id="next" class="primary">${action} ${icon('arrow')}</button>
       </div>`
    : `<div class="challenge">
         <h1>${task.title}</h1>
         <div id="question">${task.text.split('\n').map(line => '<p>' + line + '</p>').join('')}</div>
         ${extras(task)}${form(task)}
       </div>`;
  app.innerHTML = `<section class="game${unlock ? '' : ' enter'}">
    ${year}
    <div class="board frame">${progress(done, unlock)}${divider}${content}</div>
    ${restart}
  </section>`;
  if (done) {
    byId('next').onclick = () => {
      if (state.phase !== 'solved') return;
      if (state.index === tasks.length - 1) change('final');
      else change('question',state.index+1);
    };
  } else {
    byId('answer-form').onsubmit = checkAnswer;
    if (task.picture) byId('enlarge').onclick = showPicture;
  }
}
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '');
}
function checkAnswer(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (state.phase !== 'question' || !form.isConnected) return;
  const task = tasks[state.index];
  const value = normalize(new FormData(form).get('answer') || '');
  const feedback = byId('feedback');
  if (!value) {
    feedback.textContent = task.options ? 'Nejdřív vyber odpověď.' : 'Nejdřív zadej odpověď.';
    if (byId('answer')) byId('answer').focus();
    return;
  }
  if (value === normalize(task.answer)) {
    change('solved');
    return;
  }

  const messages = who === 'mamka' ? errors.filter(msg => !msg.startsWith('Kapitáne')) : errors;
  feedback.textContent = messages[(state.index + state.attempts) % messages.length];
  state.attempts++;
  save();
  if (state.attempts >= 2) byId('hint').hidden = false;
  if (byId('answer')) byId('answer').select();
  (state.attempts >= 2 ? byId('hint') : feedback).scrollIntoView({block:'nearest'});
}

// Velké zobrazení hádanky s přiblížením kolem středu gesta.
const viewer = byId('viewer');
const viewport = byId('viewport');
const detail = byId('detail');
const pointers = new Map();
let zoom = 1, dx = 0, dy = 0;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
function positionPicture() {
  if (!detail.naturalWidth) return;
  const scale = Math.min(viewport.clientWidth / detail.naturalWidth, viewport.clientHeight / detail.naturalHeight);
  const width = detail.naturalWidth * scale * zoom, height = detail.naturalHeight * scale * zoom;
  const limitX = Math.max(0, (width - viewport.clientWidth)/2);
  const limitY = Math.max(0, (height - viewport.clientHeight)/2);
  dx = clamp(dx, -limitX, limitX);
  dy = clamp(dy, -limitY, limitY);
  // Během gesta měníme jen transformaci. Prohlížeč nemusí znovu sázet celé SVG.
  const factor = width / detail.naturalWidth;
  detail.style.transform = `translate3d(calc(-50% + ${dx}px),calc(-50% + ${dy}px),0) scale(${factor})`;
  byId('zoom-fit').textContent = Math.round(zoom*100) + ' %';
  byId('zoom-in').disabled = zoom >= 5;
  byId('zoom-out').disabled = zoom <= 1;
  viewport.style.cursor = zoom > 1 ? 'grab' : 'zoom-in';
}
function zoomTo(value, x = 0, y = 0) {
  const before = zoom;
  zoom = clamp(value,1,5);
  dx = x - (x-dx)*zoom/before;
  dy = y - (y-dy)*zoom/before;
  positionPicture();
}
function showPicture() {
  viewer.showModal();
  detail.style.width = detail.naturalWidth ? detail.naturalWidth + 'px' : 'auto';
  document.body.classList.add('modal-open');
  zoomTo(1);
}
byId('close-viewer').onclick = () => viewer.close();
viewer.onclose = () => {
  pointers.clear();
  document.body.classList.remove('modal-open');
  if (byId('enlarge')) byId('enlarge').focus({preventScroll:true});
};
byId('zoom-in').onclick = () => zoomTo(zoom+.75);
byId('zoom-out').onclick = () => zoomTo(zoom-.75);
byId('zoom-fit').onclick = () => zoomTo(1);
detail.onload = () => { if (viewer.open) positionPicture(); };
window.addEventListener('resize', () => { if (viewer.open) positionPicture(); });
function point(event) {
  const rect = viewport.getBoundingClientRect();
  return {x:event.clientX - rect.x - rect.width/2, y:event.clientY - rect.y - rect.height/2};
}
function gesture() {
  const [a,b] = pointers.values();
  return !b ? {...a,d:0} : { x:(a.x+b.x)/2, y:(a.y+b.y)/2, d:Math.hypot(b.x-a.x,b.y-a.y) };
}
let tap;
viewport.onpointerdown = event => {
  viewport.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, point(event));
  tap = pointers.size === 1 ? point(event) : null;
};
viewport.onpointermove = event => {
  if (!pointers.has(event.pointerId)) return;
  const last = gesture();
  pointers.set(event.pointerId, point(event));
  const now = gesture();
  if (tap && Math.hypot(tap.x-now.x,tap.y-now.y)>5) tap = null;
  dx += now.x-last.x;
  dy += now.y-last.y;
  if (last.d) zoomTo(zoom*now.d/last.d, now.x, now.y);
  else positionPicture();
};
viewport.onpointerup = event => {
  pointers.delete(event.pointerId);
  if (tap && !pointers.size) zoomTo(zoom > 1 ? 1 : 2.5, tap.x, tap.y);
  tap = null;
};
viewport.onpointercancel = event => { pointers.delete(event.pointerId); tap = null; };
viewport.addEventListener('wheel', event => {
  event.preventDefault();
  const {x,y} = point(event);
  zoomTo(zoom * Math.exp(-event.deltaY/500), x, y);
},{passive:false});
viewer.onkeydown = event => {
  if (!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(event.key)) return;
  event.preventDefault();
  dx += event.key === 'ArrowLeft' ? 45 : event.key === 'ArrowRight' ? -45 : 0;
  dy += event.key === 'ArrowUp' ? 45 : event.key === 'ArrowDown' ? -45 : 0;
  positionPicture();
};

function finish() {
  const meaning = tasks.map(({letter,meaning}) => `<li><b>${letter}</b><span>–</span>${meaning}</li>`).join('');
  app.innerHTML = `<section class="final enter">
    ${year}
    <div class="celebration" aria-hidden="true">
      <div class="rays"></div>
      <div class="gift"><i class="lid"></i></div>
    </div>
    <h1>${recipient.done}</h1>
    <p class="congrats">${recipient.congrats}</p>
    <div class="reveal frame">
      <p>Tady je tvoje tajné heslo pro otevření vánočního voucheru, který najdeš v příloze e-mailu.</p>
      <button id="code" class="tiles" aria-label="Označit heslo ${password} pro ruční kopírování">${tiles([...password])}</button>
      <button class="primary" id="copy">${icon('copy')} Zkopírovat heslo</button>
      <p id="copy-status" role="status"></p>
      <input id="manual" type="text" readonly hidden value="${password}" aria-label="Heslo k ručnímu zkopírování">
    </div>
    <div class="keepsake">
      <div class="meaning">
        <h2>Co se v hesle skrývá?</h2>
        <ul>${meaning}</ul>
        <p>Sedm iniciál. Sedm členů rodiny. Jedna rodina.</p>
      </div>
      ${divider}
      ${letter(recipient.wish)}
    </div>
    ${restart}
  </section>`;
  const manual = byId('manual');
  const status = byId('copy-status');
  function selectPassword() {
    status.textContent = 'Podrž prst na označeném hesle a zvol Zkopírovat.';
    manual.hidden = false;
    manual.focus();
    manual.select();
    manual.setSelectionRange(0, password.length);
  }
  manual.onclick = byId('code').onclick = selectPassword;
  byId('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(password);
      manual.hidden = true;
      status.textContent = 'Heslo bylo zkopírováno.';
    } catch { selectPassword(); }
  };
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i=0; i<42; i++) {
      const spark = document.createElement('i');
      spark.className = 'confetti';
      spark.style.cssText = `--x:${Math.random()*88-44}vw;--y:${-50-Math.random()*130}px;animation-delay:${.48+Math.random()*.32}s`;
      app.querySelector('.celebration').appendChild(spark);
    }
  }
}

winterSky();
navigate();
document.body.classList.add('ready');
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Hra zůstává funkční i při zakázaných service workerech.
  });
}
