/* Fluid Mechanics practice engine. Exercises are defined in ex/mNN.js as FM.add({...}). */
(function () {
  'use strict';
  const FM = window.FM = { exercises: [], modules: {} };

  // ---------- helpers available to exercise files ----------
  FM.g = 9.81;
  FM.rand = (a, b, step) => { const x = a + Math.random() * (b - a); return step ? Math.round(x / step) * step : x; };
  FM.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  FM.shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  FM.sig = (x, n = 3) => {
    if (!isFinite(x)) return String(x);
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) {
      const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e);
      return `${(+m.toPrecision(n)).toString()} × 10<sup>${e}</sup>`;
    }
    return (+x.toPrecision(n)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  };
  FM.num = s => {
    if (s == null) return NaN;
    let t = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, '').replace(/\s+/g, '');
    t = t.replace(/[x×*]10\^?\(?(-?\d+)\)?/i, 'e$1');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return NaN;
    return parseFloat(t);
  };
  FM.svg = (w, h, inner, label) => `<svg class="figure" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" role="img" aria-label="${label || 'diagram'}">${inner}</svg>`;

  // ---------- mastery store ----------
  const KEY = 'fm-practice-mastery-v1';
  FM.load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return FM._mem || (FM._mem = {}); } };
  FM.save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { FM._mem = d; } };
  FM.reset = () => { try { localStorage.removeItem(KEY); } catch (e) { } FM._mem = {}; };

  FM.module = (n, info) => { FM.modules[n] = info; };
  FM.add = ex => { FM.exercises.push(ex); };

  // ---------- rendering ----------
  let uid = 0;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function renderPart(p, host) {
    const box = el('div', 'part');
    if (p.q) box.appendChild(el('div', 'prompt', p.q));
    p._id = ++uid;
    if (p.type === 'html') { box.appendChild(el('div', '', p.html)); }
    else if (p.type === 'sim') { const s = el('div'); box.appendChild(s); setTimeout(() => p.mount(s), 0); }
    else if (p.type === 'num') {
      p._inputs = p.fields.map(f => {
        const row = el('div', 'nrow');
        const id = 'n' + (++uid);
        row.appendChild(el('label', '', f.label)).setAttribute('for', id);
        const inp = el('input'); inp.id = id; inp.inputMode = 'decimal'; inp.autocomplete = 'off'; inp.placeholder = 'number';
        row.appendChild(inp);
        row.appendChild(el('span', 'unit', f.unit || ''));
        box.appendChild(row);
        return inp;
      });
    }
    else if (p.type === 'choice') {
      const multi = Array.isArray(p.ans);
      if (multi) box.appendChild(el('div', 'small', 'Select all that apply.'));
      const opts = el('div', 'opts');
      p._sel = new Set();
      p._btns = p.opts.map((o, i) => {
        const b = el('button', 'opt', o); b.type = 'button';
        b.onclick = () => {
          if (multi) { p._sel.has(i) ? p._sel.delete(i) : p._sel.add(i); }
          else { p._sel.clear(); p._sel.add(i); }
          p._btns.forEach((x, j) => x.classList.toggle('sel', p._sel.has(j)));
        };
        opts.appendChild(b); return b;
      });
      box.appendChild(opts);
      if (p.why) { p._why = el('div', 'why', '💡 ' + p.why); box.appendChild(p._why); }
    }
    else if (p.type === 'sort') {
      box.appendChild(el('div', 'small', 'Drag each card into a box, or click a card and then click a box.'));
      const pool = el('div', 'pool'); box.appendChild(pool);
      const bins = el('div', 'bins'); bins.style.gridTemplateColumns = `repeat(${Math.min(p.bins.length, 4)}, minmax(0,1fr))`;
      let selected = null;
      const place = (card, target) => { target.appendChild(card); card.classList.remove('sel', 'ok', 'bad'); selected = null; };
      p._binEls = p.bins.map(name => {
        const w = el('div', 'binwrap'); w.appendChild(el('h5', '', name));
        const b = el('div', 'bin'); w.appendChild(b); bins.appendChild(w);
        b.addEventListener('dragover', e => { e.preventDefault(); b.classList.add('hot'); });
        b.addEventListener('dragleave', () => b.classList.remove('hot'));
        b.addEventListener('drop', e => { e.preventDefault(); b.classList.remove('hot'); const c = document.getElementById(e.dataTransfer.getData('text')); if (c) place(c, b); });
        b.addEventListener('click', e => { if (selected && e.target === b) place(selected, b); });
        return b;
      });
      [pool].forEach(b => {
        b.addEventListener('dragover', e => e.preventDefault());
        b.addEventListener('drop', e => { e.preventDefault(); const c = document.getElementById(e.dataTransfer.getData('text')); if (c) place(c, pool); });
        b.addEventListener('click', e => { if (selected && e.target === pool) place(selected, pool); });
      });
      p._cards = FM.shuffle(p.items.map((it, i) => ({ it, i }))).map(({ it, i }) => {
        const c = el('div', 'item', it[0]); c.id = 'c' + (++uid); c.draggable = true; c.tabIndex = 0; c._bin = it[1];
        c.addEventListener('dragstart', e => e.dataTransfer.setData('text', c.id));
        c.addEventListener('click', e => { e.stopPropagation(); if (selected === c) { c.classList.remove('sel'); selected = null; return; } if (selected) selected.classList.remove('sel'); selected = c; c.classList.add('sel'); });
        c.addEventListener('keydown', e => { const k = parseInt(e.key, 10); if (k >= 1 && k <= p.bins.length) place(c, p._binEls[k - 1]); if (e.key === '0') place(c, pool); });
        pool.appendChild(c); return c;
      });
      box.appendChild(bins);
      box.appendChild(el('div', 'small', 'Keyboard: focus a card and press 1–' + p.bins.length + ' to place it (0 returns it).'));
    }
    else if (p.type === 'order') {
      const ol = el('ul', 'olist');
      let order = FM.shuffle(p.steps.map((s, i) => i));
      if (order.every((v, i) => v === i) && order.length > 1) order.reverse();
      p._order = order;
      const draw = () => {
        ol.innerHTML = '';
        p._order.forEach((si, pos) => {
          const li = el('li'); li.dataset.si = si;
          li.appendChild(el('span', 'small', (pos + 1) + '.'));
          li.appendChild(el('span', 't', p.steps[si]));
          const up = el('button', 'ghost', '▲'); up.type = 'button'; up.setAttribute('aria-label', 'move up'); up.disabled = pos === 0;
          const dn = el('button', 'ghost', '▼'); dn.type = 'button'; dn.setAttribute('aria-label', 'move down'); dn.disabled = pos === p._order.length - 1;
          up.onclick = () => { [p._order[pos - 1], p._order[pos]] = [p._order[pos], p._order[pos - 1]]; draw(); };
          dn.onclick = () => { [p._order[pos + 1], p._order[pos]] = [p._order[pos], p._order[pos + 1]]; draw(); };
          li.append(up, dn); ol.appendChild(li);
        });
      };
      draw(); p._ol = ol; box.appendChild(ol);
    }
    host.appendChild(box);
  }

  function checkPart(p) {
    if (p.type === 'num') {
      let all = true;
      p.fields.forEach((f, i) => {
        const v = FM.num(p._inputs[i].value);
        const tol = f.tol == null ? 0.02 : f.tol;
        const ok = isFinite(v) && (f.abs != null ? Math.abs(v - f.ans) <= f.abs : Math.abs(v - f.ans) <= tol * Math.abs(f.ans) + 1e-12);
        p._inputs[i].classList.toggle('ok', ok); p._inputs[i].classList.toggle('bad', !ok);
        all = all && ok;
      });
      return all;
    }
    if (p.type === 'choice') {
      const want = new Set(Array.isArray(p.ans) ? p.ans : [p.ans]);
      const ok = want.size === p._sel.size && [...want].every(i => p._sel.has(i));
      p._btns.forEach((b, i) => { b.classList.remove('ok', 'bad'); if (p._sel.has(i)) b.classList.add(want.has(i) ? 'ok' : 'bad'); });
      if (p._why) p._why.classList.toggle('show', p._sel.size > 0);
      return ok;
    }
    if (p.type === 'sort') {
      let ok = true;
      p._cards.forEach(c => {
        const bi = p._binEls.indexOf(c.parentElement);
        c.classList.remove('ok', 'bad');
        if (bi < 0) { ok = false; return; }
        const good = bi === c._bin; c.classList.add(good ? 'ok' : 'bad'); ok = ok && good;
      });
      return ok;
    }
    if (p.type === 'order') {
      let ok = true;
      [...p._ol.children].forEach((li, pos) => { const good = +li.dataset.si === pos; li.classList.toggle('ok', good); li.classList.toggle('bad', !good); ok = ok && good; });
      return ok;
    }
    return true;
  }

  function revealPart(p) {
    if (p.type === 'num') p.fields.forEach((f, i) => { if (!p._inputs[i].classList.contains('ok')) p._inputs[i].placeholder = '≈ ' + (+f.ans.toPrecision(3)); });
  }

  FM.renderExercise = (ex, host, onMaster) => {
    const card = el('section', 'ex'); card.id = 'lo-' + ex.lo.replace('.', '-');
    const head = el('div', 'exhead');
    const left = el('div');
    left.appendChild(el('div', 'kind', ex.kind));
    left.appendChild(el('h3', '', ex.title));
    head.appendChild(left);
    const right = el('div'); right.style.textAlign = 'right';
    right.appendChild(el('span', 'lo', 'Outcome ' + ex.lo));
    const st = el('div', 'status', ''); right.appendChild(st);
    head.appendChild(right);
    card.appendChild(head);
    card.appendChild(el('p', 'goal', '🎯 ' + ex.goal));
    const body = el('div'); card.appendChild(body);
    const fb = el('div', 'fb'); const sol = el('div', 'sol');
    const btns = el('div', 'btns');
    const bCheck = el('button', '', 'Check answers'); bCheck.type = 'button';
    const bSol = el('button', 'ghost', 'Show worked solution'); bSol.type = 'button'; bSol.disabled = true;
    const bNew = el('button', 'ghost', '🎲 New version'); bNew.type = 'button';
    btns.append(bCheck, bSol); if (ex.random !== false) btns.append(bNew);
    card.append(btns, fb, sol);
    let inst, tries = 0;
    const setStatus = () => { const m = FM.load()[ex.lo]; st.textContent = m ? '✓ mastered' : 'not yet mastered'; st.className = 'status' + (m ? ' ok' : ''); card.classList.toggle('mastered', !!m); };
    const build = () => {
      inst = ex.build();
      body.innerHTML = ''; tries = 0;
      if (inst.intro) body.appendChild(el('div', 'prompt', inst.intro));
      inst.parts.forEach(p => renderPart(p, body));
      fb.className = 'fb'; sol.className = 'sol'; sol.innerHTML = '<h4>Worked solution</h4>' + (inst.solution || '');
      bSol.disabled = true;
    };
    bCheck.onclick = () => {
      tries++;
      const graded = inst.parts.filter(p => !['html', 'sim'].includes(p.type));
      const res = graded.map(checkPart);
      const nOk = res.filter(Boolean).length;
      bSol.disabled = false;
      if (nOk === graded.length) {
        fb.className = 'fb show ok';
        fb.innerHTML = `<b>All correct${tries === 1 ? ' on the first try' : ''}.</b> ${inst.praise || ex.praise || 'You have shown this learning outcome.'}` + (ex.random !== false ? ' Try a 🎲 new version to make sure it sticks.' : '');
        const d = FM.load(); if (!d[ex.lo]) { d[ex.lo] = Date.now(); FM.save(d); }
        setStatus(); if (onMaster) onMaster();
      } else {
        fb.className = 'fb show bad';
        fb.innerHTML = `<b>${nOk} of ${graded.length} part${graded.length > 1 ? 's' : ''} correct.</b> ` + (tries >= 2 ? 'Open the worked solution if you are stuck, then try a new version.' : (inst.hint || ex.hint || 'Check units and signs, then try again.'));
        if (tries >= 3) graded.forEach(revealPart);
      }
    };
    bSol.onclick = () => sol.classList.toggle('show');
    bNew.onclick = build;
    build(); setStatus();
    host.appendChild(card);
    return card;
  };

  // ---------- page bootstraps ----------
  FM.renderModulePage = n => {
    const info = FM.modules[n];
    document.title = `Module ${n} practice · Fluid Mechanics`;
    document.getElementById('mtitle').textContent = `Module ${n}: ${info.title}`;
    document.getElementById('mintro').innerHTML = info.intro || '';
    if (info.book) document.getElementById('booklink').href = info.book;
    const host = document.getElementById('exlist');
    const exs = FM.exercises.filter(e => e.lo.split('.')[0] == n);
    const chips = document.getElementById('chips');
    const bar = document.getElementById('mbar'); const cnt = document.getElementById('mcount');
    const update = () => {
      const d = FM.load(); const done = exs.filter(e => d[e.lo]).length;
      bar.style.width = (100 * done / exs.length) + '%';
      cnt.textContent = `${done} of ${exs.length} learning outcomes mastered`;
      chips.innerHTML = '';
      exs.forEach(e => { const a = el('a', 'lochip' + (d[e.lo] ? ' done' : ''), (d[e.lo] ? '✓ ' : '') + e.lo + ' ' + e.short); a.href = '#lo-' + e.lo.replace('.', '-'); chips.appendChild(a); });
    };
    exs.forEach(e => FM.renderExercise(e, host, update));
    update();
    const prev = document.getElementById('prev'), next = document.getElementById('next');
    if (n > 1) prev.href = `module.html?m=${n - 1}`; else prev.style.visibility = 'hidden';
    if (n < 10) next.href = `module.html?m=${n + 1}`; else next.style.visibility = 'hidden';
    if (location.hash) setTimeout(() => { const t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }, 50);
  };
})();
