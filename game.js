/* B1 Pro — gamification : XP, niveaux, série et jokers, temps passé, célébrations, voyage, calendrier, mini-jeux, défi du jour.
   Chargé avant app.js : tout est appelé à l'exécution. */
'use strict';

// ---------- État ----------
const gS = () => (S.game ||= { jokers: 0, jokerWeek: '', frozen: {}, best: {}, taskXP: {}, streakShown: '', goalShown: '', challenge: {}, stamps: {} });
const xpS = () => (S.xp ||= {});
const timeS = () => (S.time ||= {});
const xpToday = () => xpS()[today()] || 0;
const xpTotal = () => Object.values(xpS()).reduce((a, b) => a + b, 0);
const dailyGoal = () => +S.settings.dailyGoal || 60;
// Niveau n atteint à 50·(n−1)·n XP : niv. 2 = 100, niv. 5 = 1 000, niv. 10 = 4 500, niv. 18 ≈ 15 300
const levelOf = xp => { let n = 1; while (50 * n * (n + 1) <= xp) n++; return n; };
const levelSpan = n => [50 * (n - 1) * n, 50 * n * (n + 1)];
const cefrOf = xp => CEFR.filter(([t]) => xp >= t).pop()[1];
const journeyOf = id => JOURNEY.find(j => j.id === id) || JOURNEY[0];
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let saveQT;
function saveQuiet() { clearTimeout(saveQT); saveQT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 2000); }

// ---------- XP ----------
function addXP(n, label) {
  if (!n) return;
  const before = xpTotal(), d = today();
  xpS()[d] = (xpS()[d] || 0) + n; save();
  xpFloat(`+${n} XP${label ? ' · ' + label : ''}`);
  if (levelOf(before + n) > levelOf(before)) queueCelebrate({ type: 'level', n: levelOf(before + n) });
  if (cefrOf(before + n) !== cefrOf(before)) queueCelebrate({ type: 'cefr', label: cefrOf(before + n) });
  if (xpToday() >= dailyGoal() && gS().goalShown !== d) { gS().goalShown = d; queueCelebrate({ type: 'goal' }); }
}
// Une tâche de la routine rapporte 5 XP, une seule fois par jour
function awardTask(id) {
  const g = gS(), d = today(); g.taskXP[d] ||= {};
  if (g.taskXP[d][id]) return;
  g.taskXP[d][id] = true; addXP(5);
}

// ---------- Série et jokers ----------
function streakFrom(d) {
  let n = 0;
  while (d >= START) {
    if (isDone(d)) n++;
    else if (dow(d) !== 0 && !gS().frozen[d]) break;
    d = addDays(d, -1);
  }
  return n;
}
function bestStreak() {
  let best = 0, cur = 0, d = START; const td = today();
  while (d <= td) {
    if (isDone(d)) { cur++; best = Math.max(best, cur); }
    else if (dow(d) !== 0 && !gS().frozen[d] && d !== td) cur = 0;
    d = addDays(d, 1);
  }
  return best;
}
// Un joker par semaine (2 en réserve au maximum), utilisé automatiquement pour sauver la série un jour raté
function updateJokers() {
  const g = gS(), td = today();
  if (td < START) return;
  const wk = weekKey(td);
  if (g.jokerWeek !== wk) { g.jokerWeek = wk; g.jokers = Math.min(2, (g.jokers || 0) + 1); save(); }
  const missed = [];
  let d = addDays(td, -1);
  for (let i = 0; i < 3 && d >= START; i++, d = addDays(d, -1)) {
    if (isDone(d)) break;
    if (dow(d) === 0 || g.frozen[d]) continue;
    missed.unshift(d);
  }
  if (!missed.length) return;
  const before = streakFrom(addDays(missed[0], -1));
  if (before > 0 && g.jokers >= missed.length) {
    missed.forEach(x => { g.frozen[x] = true; }); g.jokers -= missed.length; save();
    queueCelebrate({ type: 'freeze', days: missed, n: before });
  }
}
function checkStreakCelebration() {
  const g = gS(), d = today();
  if (d >= START && isDone(d) && g.streakShown !== d) { g.streakShown = d; save(); queueCelebrate({ type: 'streak', n: streakFrom(d) }); }
}

// ---------- Temps passé (cours et jeux, pas les menus) ----------
const ACT_LABEL = { lesson: 'Cours', cards: 'Cartes', drill: 'Verbes', games: 'Jeux', vocal: 'Vocal', writing: 'Écrit', intensive: 'Écoute intensive', chat: 'Conversation', interview: 'Entretien', balance: 'Bilan', challenge: 'Défi du jour', shadowing: 'Shadowing', listen: 'Écoute', podcast: 'Podcast', series: 'Série', convo: 'Conversation', convo2: 'Conversation', writing_task: 'Écrit' };
let lastAct = Date.now(), lastTick = Date.now();
['pointerdown', 'keydown', 'input', 'touchstart', 'wheel'].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
function currentActivity() {
  if (ui.rec) return { a: 'vocal', force: true };
  if (ui.game?.running) return { a: 'games' };
  if (ui.tab === 'cards' && ui.review) return { a: 'cards' };
  if (ui.tab === 'learn' && ui.lesson) return { a: 'lesson' };
  if (ui.tab === 'chat' && chatS().msgs.length) return { a: 'chat', force: !!(window.speechSynthesis?.speaking || chatBusy || ui.listening) };
  if (ui.tab === 'practice' && ['drill', 'writing', 'intensive'].includes(ui.sub.practice)) return { a: ui.sub.practice };
  if (ui.tab === 'plan' && ui.sub.plan === 'apply' && ui.openQ != null) return { a: 'interview' };
  if (ui.tab === 'progress' && ui.sub.progress === 'balance') return { a: 'balance' };
  if (ui.tab === 'today' && document.activeElement?.id === 'chalIn') return { a: 'challenge' };
  return null;
}
function addTime(act, sec) {
  if (!act || !(sec > 0)) return;
  const t = (timeS()[today()] ||= {}); t[act] = Math.round((t[act] || 0) + sec); saveQuiet();
}
setInterval(() => {
  const now = Date.now(); let dt = (now - lastTick) / 1000; lastTick = now;
  const c = currentActivity(); if (!c) return;
  if (c.force) dt = Math.min(dt, 30);
  else { if (document.hidden || now - lastAct > 90000) return; dt = Math.min(dt, 10); }
  addTime(c.a, dt);
}, 5000);
const minutesOf = d => Math.round(Object.values(timeS()[d] || {}).reduce((a, b) => a + b, 0) / 60);
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`;

// ---------- Célébrations ----------
function xpFloat(text) {
  const el = document.createElement('div'); el.className = 'xp-float'; el.textContent = text;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1400);
}
const celebQ = []; let celebOpen = false;
function queueCelebrate(c) { celebQ.push(c); if (!celebOpen) { celebOpen = true; setTimeout(nextCelebrate, 300); } }
function nextCelebrate() {
  const c = celebQ.shift();
  if (!c) { celebOpen = false; return; }
  const el = document.createElement('div'); el.className = 'celebrate';
  el.innerHTML = `<div class="celeb-card">${celebHTML(c)}<button class="btn block-w" data-close-celeb style="padding:15px;margin-top:18px">${langStage() >= 2 ? '¡Vamos!' : 'Continuer'}</button></div>`;
  document.body.appendChild(el);
  if (c.type !== 'freeze') confetti();
  navigator.vibrate?.(c.type === 'level' || c.type === 'cefr' ? [30, 60, 30] : 25);
  el.addEventListener('click', e => {
    if (!e.target.closest('[data-close-celeb]') && e.target !== el) return;
    el.classList.add('out'); setTimeout(() => { el.remove(); nextCelebrate(); }, 220);
  });
}
function weekStripHTML(dark) {
  const td = today(), wk = weekKey(td), L = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  return `<div class="weekstrip ${dark ? 'dark' : ''}">${L.map((l, i) => {
    const d = addDays(wk, i), st = isDone(d) ? 'done' : gS().frozen[d] ? 'frozen' : d < td && d >= START && dow(d) !== 0 ? 'miss' : '';
    return `<div class="ws ${st} ${d === td ? 'today' : ''}"><small>${l}</small><span>${st === 'done' ? '🔥' : st === 'frozen' ? '❄️' : dow(d) === 0 && d < td ? '😴' : ''}</span></div>`;
  }).join('')}</div>`;
}
function celebHTML(c) {
  const L = langStage() >= 2;
  if (c.type === 'streak') return `<div class="celeb-emoji flame-big">🔥</div><h2>${c.n} ${c.n > 1 ? (L ? 'días de racha' : 'jours de série') : (L ? 'día de racha' : 'jour de série')}</h2><p class="muted">${c.n === 1 ? (L ? '¡Empieza la racha! Vuelve mañana.' : 'La série commence ! Reviens demain pour la faire grandir.') : (L ? '¡Sigue así!' : 'Objectif du jour rempli. Ne casse pas la chaîne !')}</p>${weekStripHTML()}`;
  if (c.type === 'level') { const [a, b] = levelSpan(c.n); return `<div class="celeb-emoji">⭐</div><h2>${L ? 'Nivel' : 'Niveau'} ${c.n}</h2><p class="muted">${xpTotal()} XP · ${L ? 'siguiente nivel en' : 'prochain niveau dans'} ${b - xpTotal()} XP</p><div class="progress" style="margin-top:12px"><i style="width:${((xpTotal() - a) / (b - a) * 100).toFixed(0)}%"></i></div>`; }
  if (c.type === 'cefr') return `<div class="celeb-emoji">🎓</div><h2>${c.label}</h2><p class="muted">${L ? '¡Subiste de nivel en tu camino hacia el B1!' : 'Tu passes un cap sur la route du B1. Vérifie-le avec ta grille d\'auto-évaluation.'}</p>`;
  if (c.type === 'goal') return `<div class="celeb-emoji">🎯</div><h2>${L ? '¡Meta del día!' : 'Objectif du jour atteint'}</h2><p class="muted">${xpToday()} XP ${L ? 'hoy' : 'aujourd\'hui'}. ${L ? 'Todo lo demás es bonus.' : 'Tout ce que tu fais en plus, c\'est du bonus.'}</p>`;
  if (c.type === 'freeze') return `<div class="celeb-emoji">❄️</div><h2>${L ? 'Comodín usado' : 'Joker utilisé'}</h2><p class="muted">${L ? 'Tu racha está a salvo' : 'Ta série de'} ${c.n} ${L ? '' : 'jours est sauvée'} (${c.days.map(d => parse(d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric' })).join(', ')}). ${L ? 'Reanuda hoy.' : 'On ne rattrape pas : on reprend aujourd\'hui.'}</p>${weekStripHTML()}`;
  if (c.type === 'session') return `<div class="celeb-emoji">🃏</div><h2>${L ? '¡Sesión terminada!' : 'Session terminée'}</h2><div class="celeb-stats"><div><b>${c.n}</b><small>${L ? 'tarjetas' : 'cartes'}</small></div><div><b>${c.pct}%</b><small>${L ? 'acertadas' : 'réussies'}</small></div><div><b>+${c.xp}</b><small>XP</small></div></div>`;
  if (c.type === 'record') return `<div class="celeb-emoji">🏆</div><h2>${L ? '¡Nuevo récord!' : 'Nouveau record !'}</h2><p class="muted">${esc(c.game)} : <b>${c.score}</b> ${L ? 'puntos' : 'points'}${c.prev ? ` (${L ? 'antes' : 'avant'} ${c.prev})` : ''}</p>`;
  if (c.type === 'stamp') { const j = journeyOf(c.id); return `<div class="stamp big" style="--c:${j.color}"><span>${j.flag}</span><b>${esc(j.country)}</b><small>${esc(parse(today()).toLocaleDateString('fr-FR'))}</small></div><h2>${L ? '¡Sello conseguido!' : 'Tampon obtenu !'}</h2><p class="muted">${L ? 'Meta del mes cumplida' : 'Jalon du mois réussi'} : ${esc(monthOf(today()).jalon)} · +100 XP</p>`; }
  return '';
}
function confetti() {
  if (reduceMotion()) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const r = devicePixelRatio || 1, W = c.width = innerWidth * r, H = c.height = innerHeight * r, ctx = c.getContext('2d');
  const cols = ['#C3D4A0', '#D9734E', '#E2A93B', '#5B9BD5', '#C8553D', '#F4F2EC', '#7E9F4E'];
  const P = Array.from({ length: 150 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .25, y: H * .38, vx: (Math.random() - .5) * 18 * r, vy: (-Math.random() * 15 - 5) * r, s: (5 + Math.random() * 6) * r, a: Math.random() * 6, va: (Math.random() - .5) * .35, c: cols[Math.random() * cols.length | 0] }));
  const t0 = performance.now();
  (function f(t) {
    ctx.clearRect(0, 0, W, H);
    for (const p of P) { p.vy += .42 * r; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .62); ctx.restore(); }
    if (t - t0 < 2800) requestAnimationFrame(f); else c.remove();
  })(t0);
}

// ---------- Barre de jeu (accueil) ----------
function ringSVG(pct, size = 64, stroke = 7, color = 'var(--accent)') {
  const R = (size - stroke) / 2, C = 2 * Math.PI * R, p = Math.max(0, Math.min(1, pct));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring"><circle cx="${size / 2}" cy="${size / 2}" r="${R}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${R}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dashoffset .6s"/></svg>`;
}
function vGameBar() {
  const td = today(), on = isDone(td), xp = xpTotal(), lv = levelOf(xp), [a, b] = levelSpan(lv), L = langStage() >= 2;
  return `<div class="gamebar">
    <button class="g-box g-streak ${on ? 'on' : ''}" data-a="goCalendar"><span class="flame">🔥</span><b>${streakFrom(on ? td : addDays(td, -1))}</b><small>${L ? 'racha' : 'série'}</small></button>
    <div class="g-box g-ring">${ringSVG(xpToday() / dailyGoal())}<div class="g-ring-t"><b>${xpToday()}</b><small>/${dailyGoal()} XP</small></div></div>
    <button class="g-box g-level" data-a="goCalendar"><div class="row between"><b>${L ? 'Nivel' : 'Niv.'} ${lv}</b><span class="tag">${cefrOf(xp)}</span></div><div class="progress"><i style="width:${((xp - a) / (b - a) * 100).toFixed(0)}%"></i></div><small>${b - xp} XP → ${lv + 1}</small></button>
    <div class="g-box g-joker" title="Jokers"><span>❄️</span><b>${gS().jokers || 0}</b><small>joker${(gS().jokers || 0) > 1 ? 's' : ''}</small></div>
  </div>${weekStripHTML()}`;
}

// ---------- Voyage ----------
function weekState(w) {
  const td = today(), ws = addDays(START, w * 7), we = addDays(ws, 6);
  if (ws > td) return 'locked';
  let n = 0; for (let i = 0; i < 7; i++) { const d = addDays(ws, i); if (d <= td && (isDone(d) || gS().frozen[d])) n++; }
  if (td <= we) return n >= 4 ? 'done' : 'current';
  return n >= 4 ? 'done' : 'missed';
}
function vJourney() {
  const td = today(), L = langStage() >= 2, cur = monthOf(td).id;
  const weeks = Math.ceil((diffDays(START, END) + 1) / 7);
  let html = '', k = 0;
  for (const j of JOURNEY) {
    const m = MONTHS[j.id - 1], reached = cur >= j.id || td > m.to, stamped = S.milestones[j.id];
    html += `<div class="j-country ${reached ? '' : 'locked'}" style="--c:${j.color}"><span class="j-flag">${j.flag}</span><div><b>${esc(j.country)}</b><small>${L ? 'Mes' : 'Mois'} ${j.id} · ${esc(j.city)} · ${esc(L ? m.es : m.fr)}</small></div>${stamped ? '<span class="j-ok">✓</span>' : ''}</div>`;
    for (let w = 0; w < weeks; w++) {
      const ws = addDays(START, w * 7);
      if (monthOf(ws).id !== j.id || ws > END) continue;
      const st = weekState(w), x = 50 + 26 * Math.sin(k++ * 0.85);
      html += `<div class="j-row"><div class="j-node ${st}" style="left:${x}%;--c:${j.color}"><span>${st === 'done' ? '★' : st === 'current' ? '' : st === 'missed' ? '·' : '🔒'}</span>${st === 'current' ? `<em>${L ? 'Estás aquí' : 'Tu es ici'}</em>` : ''}<small>S${w + 1}</small></div></div>`;
    }
    html += `<div class="j-row"><div class="j-goal ${stamped ? 'done' : ''}" style="--c:${j.color}"><span>${stamped ? '🛂' : '🎯'}</span><small>${esc(m.jalon)}</small></div></div>`;
  }
  const stamps = JOURNEY.filter(j => S.milestones[j.id]);
  return `<p class="small muted" style="margin-top:0">${L ? 'Cada semana con 4 días hechos o más gana una estrella. Cada meta del mes da un sello en tu pasaporte.' : 'Chaque semaine avec au moins 4 jours faits gagne une étoile. Chaque jalon du mois réussi te donne un tampon de passeport.'}</p>
    <div class="journey">${html}</div>
    <hr class="sep"><h3>🛂 ${L ? 'Pasaporte' : 'Passeport'}</h3>
    <div class="stamps">${JOURNEY.map(j => `<div class="stamp ${S.milestones[j.id] ? '' : 'empty'}" style="--c:${j.color}"><span>${j.flag}</span><b>${esc(j.country)}</b><small>${S.milestones[j.id] ? '✓' : (L ? 'Mes ' : 'Mois ') + j.id}</small></div>`).join('')}</div>
    ${stamps.length ? '' : `<p class="small muted">${L ? 'Marca la meta del mes como hecha para conseguir tu primer sello.' : 'Marque le jalon du mois comme fait pour obtenir ton premier tampon.'}</p>`}`;
}
function journeyTeaser() {
  const td = today(), m = monthOf(td), next = JOURNEY.find(j => j.id === m.id + 1), cur = journeyOf(m.id), L = langStage() >= 2;
  const days = next ? diffDays(td, MONTHS[next.id - 1].from) : 0;
  return `<button class="teaser" data-a="goJourney" style="--c:${cur.color}"><span class="j-flag">${cur.flag}</span><div class="grow" style="text-align:left"><b>${esc(cur.country)}</b><small>${next ? `${L ? 'Próxima etapa' : 'Prochaine étape'} : ${next.flag} ${esc(next.country)} ${L ? 'en' : 'dans'} ${days} ${L ? 'días' : 'jours'}` : (L ? '¡Última etapa!' : 'Dernière étape !')}</small></div>${I.arrow}</button>`;
}

// ---------- Calendrier ----------
function vCalendar() {
  const td = today(), L = langStage() >= 2;
  const ym = ui.calMonth || td.slice(0, 7);
  const [y, mo] = ym.split('-').map(Number);
  const first = `${ym}-01`, nDays = new Date(y, mo, 0).getDate(), offset = (dow(first) + 6) % 7;
  const allDays = Object.keys(timeS()).concat(Object.keys(S.days || {}));
  const trained = [...new Set(allDays)].filter(d => d >= START && (isDone(d) || minutesOf(d) > 0));
  const totalMin = [...new Set(Object.keys(timeS()))].reduce((a, d) => a + minutesOf(d), 0);
  const monthMin = Array.from({ length: nDays }, (_, i) => minutesOf(`${ym}-${pad(i + 1)}`)).reduce((a, b) => a + b, 0);
  const lvl = m => m === 0 ? 0 : m < 10 ? 1 : m < 25 ? 2 : m < 45 ? 3 : 4;
  const cells = Array.from({ length: offset }, () => '<div></div>').concat(Array.from({ length: nDays }, (_, i) => {
    const d = `${ym}-${pad(i + 1)}`, m = minutesOf(d), done = isDone(d), fr = gS().frozen[d];
    return `<button class="cal-day l${lvl(m)} ${d === td ? 'today' : ''} ${d > td ? 'future' : ''}" data-a="calDay" data-v="${d}"><small>${i + 1}</small><span>${done ? '🔥' : fr ? '❄️' : ''}</span>${m ? `<em>${m}′</em>` : ''}</button>`;
  }));
  // 8 dernières semaines
  const weeks = Array.from({ length: 8 }, (_, i) => { const ws = addDays(weekKey(td), -7 * (7 - i)); let m = 0; for (let k = 0; k < 7; k++) m += minutesOf(addDays(ws, k)); return { ws, m }; });
  const maxW = Math.max(60, ...weeks.map(w => w.m));
  const monthName = new Date(y, mo - 1, 1).toLocaleDateString(L ? 'es-MX' : 'fr-FR', { month: 'long', year: 'numeric' });
  return `<div class="stats" style="grid-template-columns:repeat(4,1fr)">
      <div class="stat"><b>🔥 ${streakFrom(isDone(td) ? td : addDays(td, -1))}</b><span>${L ? 'racha actual' : 'série actuelle'}</span></div>
      <div class="stat"><b>${bestStreak()}</b><span>${L ? 'mejor racha' : 'meilleure série'}</span></div>
      <div class="stat"><b>${trained.length}</b><span>${L ? 'días entrenados' : 'jours entraînés'}</span></div>
      <div class="stat"><b>${fmtMin(totalMin)}</b><span>${L ? 'en total' : 'au total'}</span></div>
    </div>
    <div class="row between gap-l"><button class="icon-btn" data-a="calNav" data-v="-1">${I.arrow.replace('<svg', '<svg style="transform:rotate(180deg)"')}</button><h3 class="cap" style="margin:0">${esc(monthName)} · ${fmtMin(monthMin)}</h3><button class="icon-btn" data-a="calNav" data-v="1">${I.arrow}</button></div>
    <div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<div class="cal-h">${x}</div>`).join('')}${cells.join('')}</div>
    <div class="row wrap small muted" style="gap:12px;margin-top:10px"><span>🔥 ${L ? 'objetivo cumplido' : 'objectif rempli'}</span><span>❄️ joker</span><span class="cal-legend"><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> ${L ? 'tiempo de práctica' : 'temps d\'entraînement'}</span></div>
    <hr class="sep"><h3>${L ? 'Minutos por semana' : 'Minutes par semaine'}</h3>
    <div class="bars">${weeks.map(w => `<div class="bar"><em>${w.m || ''}</em><i style="height:${Math.max(3, w.m / maxW * 100)}%"></i><small>${parse(w.ws).getDate()}/${parse(w.ws).getMonth() + 1}</small></div>`).join('')}</div>
    <p class="small muted">${L ? 'Solo cuenta el tiempo en cursos, juegos y temporizadores, no en los menús.' : 'Seul le temps passé dans les cours, les jeux, les conversations et les minuteurs est compté, pas la navigation dans les menus.'}</p>`;
}
function dayDetail(d) {
  const t = timeS()[d] || {}, rec = S.days?.[d], xp = xpS()[d] || 0, L = langStage() >= 2;
  const acts = Object.entries(t).sort((a, b) => b[1] - a[1]), max = Math.max(1, ...acts.map(x => x[1]));
  const tasks = rec ? Object.keys(rec.done).filter(k => rec.done[k]) : [];
  modal(`<div class="row between" style="margin-bottom:6px"><h3 class="cap" style="margin:0">${esc(parse(d).toLocaleDateString(L ? 'es-MX' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}</h3><button class="icon-btn" data-a="close">${I.x}</button></div>
    <div class="row wrap" style="gap:6px;margin-bottom:12px">${isDone(d) ? '<span class="st s2">🔥 Objectif rempli</span>' : gS().frozen[d] ? '<span class="st">❄️ Joker</span>' : ''}<span class="st">${fmtMin(minutesOf(d))}</span><span class="st s1">+${xp} XP</span></div>
    ${acts.length ? acts.map(([a, s]) => `<div class="act-row"><span>${esc(ACT_LABEL[a] || a)}</span><div class="act-bar"><i style="width:${(s / max * 100).toFixed(0)}%"></i></div><b>${Math.max(1, Math.round(s / 60))} min</b></div>`).join('') : `<p class="muted small">${L ? 'Sin tiempo registrado.' : 'Aucun temps enregistré ce jour-là.'}</p>`}
    ${tasks.length ? `<hr class="sep"><p class="eyebrow">${L ? 'Tareas hechas' : 'Tâches faites'}</p><div class="chips">${tasks.map(k => `<span class="chip on">✓ ${esc(TASKS[k] ? tTask(k)[0] : k)}</span>`).join('')}</div>` : ''}`);
}

// ---------- Mini-jeux ----------
const GAMES = {
  serestar: { icon: '⚡', fr: 'Ser o estar', es: 'Ser o estar', desc: 'Choisis le bon verbe, vite', items: () => parseGame(GAME_SER_ESTAR) },
  pasado: { icon: '⏳', fr: 'Passé simple ou imparfait', es: 'Indefinido o imperfecto', desc: 'Le vrai marqueur du B1', items: () => parseGame(GAME_PASADO) },
  conj: { icon: '🔁', fr: 'Conjugaison express', es: 'Conjugación exprés', desc: 'Les 30 verbes, temps du mois', items: null },
  traps: { icon: '🪤', fr: 'Tes pièges', es: 'Tus trampas', desc: 'Tes propres erreurs', items: () => S.errors.filter(e => e.a && e.b).map(e => { const [ok, why] = e.b.split(' — '); return { q: langStage() >= 2 ? '¿Cuál es correcta?' : 'Laquelle est correcte ?', ok: ok.trim(), no: e.a.trim(), why: why || '', w: e.n || 1 }; }) }
};
function conjQuestion() {
  const tenses = monthOf(today()).tenses, [inf, , fr] = rnd(VERBS), p = Math.floor(Math.random() * 5), tense = rnd(tenses);
  const ok = conj(inf, tense, p), opts = new Set([ok]);
  const others = [0, 1, 2, 3, 4].filter(x => x !== p).map(x => conj(inf, tense, x));
  const otherT = Object.keys(TENSES).filter(x => x !== tense && x !== 'proximo').map(x => conj(inf, x, p));
  for (const o of shuffle(others).slice(0, 2).concat(shuffle(otherT))) { if (opts.size >= 4) break; opts.add(o); }
  return { q: `<b>${inf}</b> <span class="muted">(${esc(fr)})</span> · ${PERSONS[p]} · ${TENSES[tense].label}`, ok, opts: shuffle([...opts]), why: `${PERSONS[p]} ${ok} (${TENSES[tense].fr.toLowerCase()})`, raw: true };
}
function nextQuestion() {
  const g = ui.game;
  if (g.id === 'conj') { g.cur = conjQuestion(); return; }
  if (!g.pool.length) g.pool = g.id === 'traps' ? shuffle(g.all.flatMap(x => Array(Math.min(3, x.w || 1)).fill(x))) : shuffle(g.all);
  const it = g.pool.pop();
  g.cur = { q: it.q.includes('___') ? esc(it.q).replace('___', '<span class="blank">&nbsp;</span>') : esc(it.q), ok: it.ok, opts: shuffle([it.ok, it.no]), why: it.why, sentence: it.q };
}
function startGame(id) {
  const all = GAMES[id].items ? GAMES[id].items() : null;
  if (id === 'traps' && all.length < 3) { toast(langStage() >= 2 ? 'Necesitas al menos 3 errores en tu cuaderno' : 'Il faut au moins 3 erreurs dans ton carnet'); return; }
  ui.game = { id, all, pool: [], score: 0, combo: 0, maxCombo: 0, good: 0, bad: 0, mistakes: [], t0: Date.now(), dur: 60, running: true, lock: false };
  nextQuestion();
  clearInterval(ui.gameIv);
  ui.gameIv = setInterval(() => {
    const g = ui.game; if (!g?.running) return clearInterval(ui.gameIv);
    const left = Math.max(0, g.dur - (Date.now() - g.t0) / 1000);
    const bar = $('#gTime'); if (bar) bar.style.width = (left / g.dur * 100) + '%';
    const tt = $('#gLeft'); if (tt) tt.textContent = Math.ceil(left);
    if (left <= 0) endGame();
  }, 100);
}
function answerGame(v) {
  const g = ui.game; if (!g?.running || g.lock) return;
  const right = v === g.cur.ok;
  if (right) { g.combo++; g.maxCombo = Math.max(g.maxCombo, g.combo); g.good++; g.score += 1 + (g.combo >= 5 ? 2 : g.combo >= 3 ? 1 : 0); }
  else { g.combo = 0; g.bad++; g.mistakes.push({ q: g.cur.sentence ? g.cur.sentence.replace('___', '<b>' + esc(g.cur.ok) + '</b>') : esc(g.cur.ok), why: g.cur.why }); }
  g.flash = { v, right };
  g.lock = true; render();
  setTimeout(() => { if (!ui.game?.running) return; g.lock = false; g.flash = null; nextQuestion(); render(); }, right ? 380 : 1500);
}
function endGame() {
  const g = ui.game; if (!g?.running) return;
  g.running = false; clearInterval(ui.gameIv);
  const best = gS().best[g.id] || 0, rec = g.score > best;
  if (rec) gS().best[g.id] = g.score;
  g.xp = Math.min(40, g.score) + (rec && best ? 10 : 0);
  save(); render();
  addXP(g.xp, GAMES[g.id].fr);
  if (rec && g.score > 0) queueCelebrate({ type: 'record', game: GAMES[g.id][langStage() >= 2 ? 'es' : 'fr'], score: g.score, prev: best });
}
function vGames() {
  const g = ui.game, L = langStage() >= 2;
  if (g?.running) {
    const left = Math.max(0, g.dur - (Date.now() - g.t0) / 1000);
    return `<div class="game">
      <div class="row between"><button class="icon-btn" data-a="gameQuit">${I.x}</button><span class="g-score">${g.score} pts</span><span class="g-combo ${g.combo >= 3 ? 'hot' : ''}">${g.combo >= 3 ? '🔥 ×' + g.combo : ''}</span><b id="gLeft" class="g-left">${Math.ceil(left)}</b></div>
      <div class="g-time"><i id="gTime" style="width:${left / g.dur * 100}%"></i></div>
      <div class="g-q"><span class="tr" data-lang="es">${g.cur.q}</span></div>
      <div class="g-opts ${g.cur.opts.length > 2 ? 'four' : ''}">${g.cur.opts.map(o => `<button class="g-opt ${g.flash ? (o === g.cur.ok ? 'right' : o === g.flash.v ? 'wrong' : 'dim') : ''}" data-a="gameAns" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      ${g.flash && !g.flash.right ? `<div class="g-why">${esc(g.cur.why)}</div>` : ''}
    </div>`;
  }
  if (g && !g.running) {
    return `<div class="game-end"><div class="celeb-emoji" style="font-size:54px">${g.score >= (gS().best[g.id] || 0) && g.score > 0 ? '🏆' : '⏱️'}</div><h2>${g.score} ${L ? 'puntos' : 'points'}</h2>
      <div class="celeb-stats"><div><b>${g.good}</b><small>${L ? 'bien' : 'justes'}</small></div><div><b>${g.bad}</b><small>${L ? 'errores' : 'erreurs'}</small></div><div><b>×${g.maxCombo}</b><small>combo</small></div><div><b>+${g.xp}</b><small>XP</small></div></div>
      <p class="small muted">${L ? 'Récord' : 'Record'} : ${gS().best[g.id] || 0}</p>
      ${g.mistakes.length ? `<div class="soft" style="text-align:left;margin-top:12px"><p class="eyebrow">${L ? 'A repasar' : 'À revoir'}</p>${g.mistakes.slice(0, 8).map(m => `<div class="list-item small"><div>${m.q}</div><div class="muted">${esc(m.why)}</div></div>`).join('')}</div>` : ''}
      <div class="row gap-l"><button class="btn ghost" data-a="gameBack">${L ? 'Volver' : 'Retour'}</button><button class="btn grow" data-a="gameStart" data-v="${g.id}">${L ? 'Otra vez' : 'Rejouer'}</button></div></div>`;
  }
  return `<p class="small muted" style="margin-top:0">${L ? '60 segundos. Las respuestas seguidas dan bonus.' : '60 secondes chrono. Les bonnes réponses à la suite donnent un bonus (combo).'}</p>
    <div class="game-tiles">${Object.entries(GAMES).map(([k, x]) => `<button class="game-tile" data-a="gameStart" data-v="${k}"><span class="gt-icon">${x.icon}</span><b>${esc(L ? x.es : x.fr)}</b><small>${esc(x.desc)}</small><em>🏆 ${gS().best[k] || 0}</em></button>`).join('')}</div>`;
}

// ---------- Défi du jour (Claude) ----------
function vChallenge() {
  if (!hasKey()) return '';
  const td = today(), c = gS().challenge[td], L = langStage() >= 2;
  if (!c) return `<section class="block challenge"><div class="row between"><h3 style="margin:0">🎯 ${L ? 'Reto del día' : 'Défi du jour'}</h3><span class="tag">+30 XP</span></div><p class="small muted">${L ? 'Una mini misión de 2 minutos preparada por Claude.' : 'Une mini-mission de 2 minutes préparée par Claude, liée à ton mois.'}</p><button class="btn sage" data-a="chalNew">✨ ${L ? 'Ver el reto' : 'Voir le défi'}</button></section>`;
  return `<section class="block challenge ${c.done ? 'done' : ''}"><div class="row between"><h3 style="margin:0">🎯 ${L ? 'Reto del día' : 'Défi du jour'}</h3><span class="tag">${c.done ? '✓ +30 XP' : '+30 XP'}</span></div>
    <p class="tr" data-lang="fr" style="font-weight:600;margin:12px 0 4px">${esc(c.reto)}</p>${c.pista ? `<p class="small muted tr" data-lang="es" style="margin:0 0 10px">💡 ${esc(c.pista)}</p>` : ''}
    ${c.done ? `<p class="small muted">${L ? '¡Hecho! Vuelve mañana.' : 'Défi relevé ! Un nouveau demain.'}</p>` : `<textarea id="chalIn" data-in="chal" rows="4" placeholder="${L ? 'Tu respuesta en español…' : 'Ta réponse en espagnol…'}">${esc(c.answer || '')}</textarea>
    <div class="row gap-l">${canListen ? `<button class="btn ghost" data-a="chalDictate">${I.mic}</button>` : ''}<button class="btn grow" data-a="chalSend">✨ ${L ? 'Corregir' : 'Envoyer et corriger'}</button></div>`}</section>`;
}

// ---------- Avant / après (vocaux) ----------
function sparkSVG(vals, w = 260, h = 56) {
  if (vals.length < 2) return '';
  const mx = Math.max(...vals), mn = Math.min(...vals), sp = Math.max(1, mx - mn);
  const pts = vals.map((v, i) => [i / (vals.length - 1) * (w - 8) + 4, h - 6 - (v - mn) / sp * (h - 16)]);
  return `<svg viewBox="0 0 ${w} ${h}" class="spark"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(p => p.join(',')).join(' ')}"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="var(--accent)"/>`).join('')}</svg>`;
}
function vBeforeAfter() {
  const withAudio = VOCALS.filter(v => v.blob), wpm = VOCALS.filter(v => v.wpm).map(v => v.wpm), L = langStage() >= 2;
  if (withAudio.length < 2 && wpm.length < 2) return '';
  const f = withAudio[0], l = withAudio[withAudio.length - 1];
  return `<hr class="sep"><h3>${L ? 'Antes / después' : 'Avant / après'}</h3>
    ${withAudio.length >= 2 ? `<div class="ba"><button class="ba-item" data-a="play" data-v="${f.id}"><small>${L ? 'Primero' : 'Premier'} · ${esc(f.date)}</small><b>${I.play} ${fmt(f.dur)}</b>${f.wpm ? `<em>${f.wpm} ${L ? 'pal./min' : 'mots/min'}</em>` : ''}</button><span class="ba-arrow">→</span><button class="ba-item now" data-a="play" data-v="${l.id}"><small>${L ? 'Último' : 'Dernier'} · ${esc(l.date)}</small><b>${I.play} ${fmt(l.dur)}</b>${l.wpm ? `<em>${l.wpm} ${L ? 'pal./min' : 'mots/min'}</em>` : ''}</button></div>` : ''}
    ${wpm.length >= 2 ? `<p class="eyebrow gap-l">${L ? 'Palabras por minuto' : 'Mots par minute'}</p>${sparkSVG(wpm)}` : ''}`;
}

// ---------- Actions ----------
window.GAME_ACTIONS = {
  goCalendar: () => { ui.tab = 'progress'; ui.sub.progress = 'calendar'; window.scrollTo(0, 0); },
  goJourney: () => { ui.tab = 'plan'; ui.sub.plan = 'journey'; window.scrollTo(0, 0); },
  calNav: v => { const [y, m] = (ui.calMonth || today().slice(0, 7)).split('-').map(Number); const d = new Date(y, m - 1 + +v, 1); ui.calMonth = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; },
  calDay: v => { dayDetail(v); return false; },
  gameStart: v => { startGame(v); },
  gameAns: v => { answerGame(v); return false; },
  gameQuit: () => { if (ui.game) { ui.game.running = false; clearInterval(ui.gameIv); } ui.game = null; },
  gameBack: () => { ui.game = null; },
  chalNew: async () => {
    const { m } = monthCtx();
    busyModal('Claude prépare ton défi…');
    try {
      const j = await aiJSON(`Eres su coach de español. ${PROFILE}\nCrea UN reto de producción para hoy: 2 minutos, en español, ligado al mes (${m.fr}; gramática: ${m.grammar}; tema: ${m.theme}) y a su vida (fútbol, fotografía, viajes, trabajo, VIA). "reto": la consigna en francés, concreta (ej. «Raconte en 5 phrases au passé…»). "pista": un inicio de frase o 2-3 palabras útiles en español.`,
        `Fecha ${today()}. Evita repetir: ${Object.values(gS().challenge).slice(-5).map(c => c.reto).join(' | ') || 'nada'}`, obj({ reto: STR_T, pista: STR_T }), 'low');
      gS().challenge[today()] = { reto: j.reto, pista: j.pista, answer: '', done: false }; save(); closeModal(); render();
    } catch (e) { closeModal(); aiError(e); }
    return false;
  },
  chalDictate: () => { listenOnce('es-MX', alts => { const c = gS().challenge[today()]; let s = alts[0].trim(); s = s.charAt(0).toUpperCase() + s.slice(1); c.answer = (c.answer ? c.answer.trim() + ' ' : '') + s + '.'; save(); render(); }); return false; },
  chalSend: async () => {
    const c = gS().challenge[today()]; if (!c?.answer?.trim()) return false;
    const res = await correctText(c.answer, 'reto del día: ' + c.reto);
    if (res && !c.done) { c.done = true; save(); addXP(10, 'Défi'); render(); }
    return false;
  }
};
