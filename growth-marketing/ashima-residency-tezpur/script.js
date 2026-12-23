(() => {
  const C = window.ASHIMA, $ = id => document.getElementById(id);
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const price = L => L >= 100 ? `₹${(L / 100).toFixed(2)} crore` : `₹${L.toFixed(2)} lakh`;
  const label = k => `${C.types[k].name}, ${C.types[k].area.toLocaleString('en-IN')} sq ft`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let sel = { block: 'A', unit: 1, floor: 4 };
  const typeOf = s => C.blocks[s.block][s.unit];

  $('draft').hidden = !C.draft;
  $('completion').textContent = C.completionDate ||
    'We are confirming the current date with Assam RERA. Ask us for the date for your block.';
  $('d-note').textContent = C.priceNote;

  // Size buttons
  for (const k of Object.keys(C.types)) {
    const n = Object.values(C.blocks).flat().filter(t => t === k).length * 8;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.type = k;
    b.innerHTML = `<strong>${C.types[k].name}</strong><span>${C.types[k].area.toLocaleString('en-IN')} sq ft</span><span>${n} flats</span>`;
    b.addEventListener('click', () => {
      if (typeOf(sel) === k) return;
      const block = Object.keys(C.blocks).find(x => C.blocks[x].includes(k));
      choose({ block, unit: C.blocks[block].indexOf(k), floor: 4 });
    });
    $('types').append(b);
  }

  // Blocks: one button per flat
  for (const [name, units] of Object.entries(C.blocks)) {
    const box = document.createElement('div');
    box.className = 'block'; box.style.setProperty('--w', units.length);
    box.innerHTML = `<div class="roof"></div>`;
    const grid = document.createElement('div');
    grid.className = 'wins'; grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', `Block ${name}`);
    grid.style.gridTemplateColumns = units.map(t => `${Math.round(C.types[t].area / 10)}fr`).join(' ');
    for (let floor = 8; floor >= 1; floor--) units.forEach((t, unit) => {
      const w = document.createElement('button');
      w.type = 'button'; w.className = 'win'; w.tabIndex = -1;
      Object.assign(w.dataset, { block: name, unit, floor, type: t });
      w.setAttribute('aria-label', `Flat ${name}-${unit + 1}, floor ${floor}, ${label(t)}`);
      w.addEventListener('click', () => choose({ block: name, unit, floor }));
      grid.append(w);
    });
    const cap = document.createElement('p'); cap.textContent = `Block ${name}`;
    box.append(grid, cap); $('blocks').append(box);
  }
  const wins = [...document.querySelectorAll('.win')];
  const find = s => wins.find(w => w.dataset.block === s.block && +w.dataset.unit === s.unit && +w.dataset.floor === s.floor);

  $('blocks').addEventListener('keydown', e => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step || !e.target.classList.contains('win')) return;
    e.preventDefault();
    const names = Object.keys(C.blocks);
    let { block, unit, floor } = sel;
    unit += step[0]; floor = Math.min(8, Math.max(1, floor + step[1]));
    if (unit < 0 || unit >= C.blocks[block].length) {
      const next = names[names.indexOf(block) + step[0]];
      if (!next) return;
      block = next; unit = step[0] > 0 ? 0 : C.blocks[next].length - 1;
    }
    choose({ block, unit, floor }); find(sel).focus();
  });

  function choose(s) {
    sel = s;
    const k = typeOf(s), t = C.types[k], d = s.block === 'D';
    wins.forEach(w => {
      const on = w.dataset.type === k, me = w === find(s);
      w.classList.toggle('lit', on);
      w.classList.toggle('me', me);
      w.setAttribute('aria-pressed', me); w.tabIndex = me ? 0 : -1;
      w.style.transitionDelay = on && !calm ? `${(+w.dataset.floor * 28 + +w.dataset.unit * 22)}ms` : '0ms';
    });
    document.querySelectorAll('#types button').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === k));
    const plan = 'images/' + ((s.block === 'B' && t.planB) || (d && t.planD) || t.plan);
    $('plan').src = plan; $('plan-link').href = plan;
    $('plan').alt = `Floor plan of a ${label(k)} flat`;
    $('plan').classList.toggle('across', k === '2247');
    $('d-title').textContent = label(k);
    $('d-where').textContent = `Flat ${s.block}-${s.unit + 1} on floor ${s.floor}, Block ${s.block}`;
    $('d-price').textContent = `About ${price(t.price)}`;
    const facts = [
      ['Carpet area, the space inside your walls', `${((d && t.carpetD) || t.carpet).toLocaleString('en-IN')}\u00a0sq\u00a0ft`],
      ['Balconies', `${(d && t.balconyD) || t.balcony}\u00a0sq\u00a0ft`],
      ['Super built-up area, with shared spaces', `${t.area.toLocaleString('en-IN')}\u00a0sq\u00a0ft`],
      ['Bathrooms', (d && t.bathsD) || t.baths]
    ];
    if (k === '2247') facts.push(['Also has', 'Puja room, utility and helper\'s room with toilet']);
    $('d-facts').innerHTML = facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('want').value = k;
    emi();
  }

  function emi() {
    const down = +$('down').value, rate = +$('rate').value, P = C.types[typeOf(sel)].price * 1e5;
    const r = rate / 1200, n = 240, loan = P * (1 - down / 100);
    $('emi-out').textContent = inr(Math.round(loan * r / (1 - (1 + r) ** -n) / 100) * 100);
    $('down-out').textContent = `${inr(P * down / 100)} (${down}%)`;
    $('rate-out').textContent = `${rate.toFixed(1)}%`;
  }
  $('down').addEventListener('input', emi); $('rate').addEventListener('input', emi);
  $('emi').addEventListener('submit', e => e.preventDefault());

  // Visit form: builds a WhatsApp message, stores nothing
  $('want').innerHTML = Object.keys(C.types).map(k => `<option value="${k}">${label(k)}</option>`).join('') + '<option value="">Not sure yet</option>';
  const now = new Date(); now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  $('when').min = now.toISOString().slice(0, 10);
  const nameOk = () => {
    const ok = $('name').value.trim() !== '';
    $('name-err').hidden = ok; $('name').setAttribute('aria-invalid', !ok); return ok;
  };
  $('name').addEventListener('input', () => { if (!$('name-err').hidden) nameOk(); });
  $('visit-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!nameOk()) { $('name').focus(); return; }
    const f = new FormData(e.target), k = f.get('want');
    const day = f.get('when') && new Date(f.get('when') + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    const text = [`Hello, I am ${f.get('name').trim()}.`,
      k ? `I am interested in a ${label(k)} flat at Ashima Residency Tezpur.` : 'I would like to know more about Ashima Residency Tezpur.',
      `I would like to: ${f.get('how').toLowerCase()}.`, day && `Best day: ${day}.`].filter(Boolean).join('\n');
    window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  choose(sel);
})();
