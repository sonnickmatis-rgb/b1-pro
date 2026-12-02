/* B1 Pro — l'espace Cours : leçons de grammaire, quiz, question à Claude. Chargé avant app.js. */
'use strict';

const lessonS = () => (S.lessons ||= {});
const lessonDone = id => !!lessonS()[id]?.done;
const lessonById = id => LESSONS.find(l => l.id === id);
const PERSON_LABEL = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'ellos / ustedes'];

function nextLesson() {
  const cur = monthOf(today()).id;
  return LESSONS.find(l => l.m <= cur && !lessonDone(l.id)) || LESSONS.find(l => !lessonDone(l.id));
}
function learnTeaser() {
  const l = nextLesson(); if (!l) return '';
  return `<button class="teaser learn-teaser" data-a="lessonOpen" data-v="${l.id}" style="--c:var(--accent)"><span class="j-flag">${l.icon}</span><div class="grow" style="text-align:left"><b>${langStage() >= 2 ? 'Clase recomendada' : 'Cours recommandé'}</b><small>${esc(l.title)} · ${l.min} min</small></div>${I.arrow}</button>`;
}

// ---------- Liste des cours ----------
function vLearn() {
  if (ui.lesson) { const l = lessonById(ui.lesson); if (l) return vLesson(l); ui.lesson = null; }
  const cur = monthOf(today()).id, L = langStage() >= 2, done = LESSONS.filter(l => lessonDone(l.id)).length, next = nextLesson();
  const months = [...new Set(LESSONS.map(l => l.m))];
  return hero('img/m5.jpg', `${topbar(`<span class="chip-white">${done}/${LESSONS.length}</span>`)}<div><h1>${groupLabel()}</h1><p class="lead">${L ? 'La teoría, explicada simple, en el orden de tu programa.' : 'La théorie expliquée simplement, dans l\'ordre de ton programme. Lis, écoute, puis vérifie avec le quiz.'}</p></div>`, 'small') + `
  <section class="sheet">
    ${groupSeg()}
    <div class="row between"><span class="small muted">${done} ${L ? 'clases terminadas de' : 'cours terminés sur'} ${LESSONS.length}</span><span class="small muted">+15 XP ${L ? 'por clase' : 'par cours'}</span></div>
    <div class="progress" style="margin-top:8px"><i style="width:${(done / LESSONS.length * 100).toFixed(0)}%"></i></div>
    ${next ? `<button class="next-lesson gap-l" data-a="lessonOpen" data-v="${next.id}"><span class="nl-icon">${next.icon}</span><div class="grow" style="text-align:left"><small>${L ? 'Siguiente clase' : 'Prochain cours'} · ${next.min} min</small><b>${esc(next.title)}</b><em>${esc(next.es)}</em></div><span class="btn sm">${L ? 'Empezar' : 'Commencer'}</span></button>` : `<div class="banner gap-l">🎓 ${L ? '¡Terminaste todas las clases!' : 'Tu as terminé tous les cours ! Refais les quiz pour réviser.'}</div>`}
    ${months.map(mid => { const j = journeyOf(mid), m = MONTHS[mid - 1]; return `
      <div class="l-month ${mid === cur ? 'now' : ''}" style="--c:${j.color}"><span>${j.flag}</span><div><b>${L ? 'Mes' : 'Mois'} ${mid} · ${esc(L ? m.es : m.fr)}</b>${mid === cur ? `<small>${L ? 'Este mes' : 'Ce mois-ci'}</small>` : ''}</div></div>
      ${LESSONS.filter(l => l.m === mid).map(l => { const st = lessonS()[l.id]; return `<button class="l-row ${st?.done ? 'done' : ''}" data-a="lessonOpen" data-v="${l.id}"><span class="l-icon">${l.icon}</span><div class="grow"><b>${esc(l.title)}</b><small>${esc(l.es)} · ${l.min} min</small></div>${st?.done ? `<span class="st s2">✓ ${st.score}/${l.quiz.length}</span>` : `<span class="st">${L ? 'Nueva' : 'Nouveau'}</span>`}</button>`; }).join('')}`; }).join('')}
  </section>`;
}

// ---------- Une leçon ----------
function conjTable(verbs, tense) {
  return `<div class="l-scroll"><table class="l-conj"><thead><tr><th>${TENSES[tense]?.label || ''}</th>${verbs.map(v => `<th>${v}</th>`).join('')}</tr></thead><tbody>${PERSON_LABEL.map((p, i) => `<tr><td>${p}</td>${verbs.map(v => `<td><button class="l-say" data-a="speak" data-v="${esc(conj(v, tense, i))}">${esc(conj(v, tense, i))}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function renderBlock(b) {
  if (b.t === 'rule') return `<ul class="l-rules tr" data-lang="fr">${b.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (b.t === 'conj') return conjTable(b.verbs, b.tense);
  if (b.t === 'table') return `<div class="l-scroll"><table class="l-table"><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.t === 'ex') return `<div class="l-ex">${b.items.map(([es, fr]) => `<div class="l-ex-row"><div class="grow"><b class="tr" data-lang="es">${esc(es)}</b><small class="tr" data-lang="fr">${esc(fr)}</small></div><button class="icon-btn" data-a="speak" data-v="${esc(es)}" aria-label="Écouter">${I.speak}</button></div>`).join('')}</div>`;
  if (b.t === 'tip') return `<div class="l-tip tr" data-lang="fr"><b>💡 ${langStage() >= 2 ? 'Truco' : 'Astuce'}</b> ${esc(b.text)}</div>`;
  if (b.t === 'trap') return `<div class="l-trap tr" data-lang="fr"><b>⚠️ ${langStage() >= 2 ? 'Trampa' : 'Piège'}</b> ${esc(b.text)}</div>`;
  return '';
}
function quizState(l) {
  if (!ui.quiz || ui.quiz.id !== l.id) ui.quiz = { id: l.id, order: l.quiz.map(q => shuffle(q.a.map((_, i) => i))), ans: {} };
  return ui.quiz;
}
function vLesson(l) {
  const L = langStage() >= 2, st = lessonS()[l.id] || {}, q = quizState(l), j = journeyOf(l.m);
  const answered = Object.keys(q.ans).length, good = Object.entries(q.ans).filter(([, a]) => +a === 0).length;
  const idx = LESSONS.indexOf(l), next = LESSONS[idx + 1], ask = ui.ask?.id === l.id ? ui.ask : null;
  return `<div style="padding-top:calc(14px + env(safe-area-inset-top))"></div>
  <section class="block lesson" style="--c:${j.color}">
    <div class="row between"><button class="icon-btn" data-a="lessonClose">${I.arrow.replace('<svg', '<svg style="transform:rotate(180deg)"')}</button><span class="tag" style="background:var(--soft)">${j.flag} ${L ? 'Mes' : 'Mois'} ${l.m} · ${l.min} min</span></div>
    <div class="l-head"><span class="l-big">${l.icon}</span><h2>${esc(l.title)}</h2><p class="muted" style="margin:0">${esc(l.es)}</p></div>
    <p class="l-intro tr" data-lang="fr">${esc(l.intro)}</p>
    ${l.blocks.map(renderBlock).join('')}
    <p class="small muted">${L ? 'Toca una palabra para traducirla, o una forma conjugada para escucharla.' : 'Touche un mot pour le traduire, ou une forme conjuguée pour l\'écouter.'}</p>
  </section>
  <section class="block">
    <div class="row between"><h3 style="margin:0">✅ Quiz</h3><span class="small muted">${answered}/${l.quiz.length}</span></div>
    ${l.quiz.map((qq, qi) => { const a = q.ans[qi]; return `<div class="l-q"><p class="tr" data-lang="${/[¿¡ñ]|___/.test(qq.q) ? 'es' : 'fr'}">${esc(qq.q)}</p><div class="l-opts">${q.order[qi].map(oi => `<button class="l-opt ${a != null ? (oi === 0 ? 'right' : +a === oi ? 'wrong' : 'dim') : ''}" data-a="lessonAns" data-v="${qi}:${oi}" ${a != null ? 'disabled' : ''}>${esc(qq.a[oi])}</button>`).join('')}</div>${a != null ? `<p class="small ${+a === 0 ? 'ok-t' : 'bad-t'}">${+a === 0 ? '✓' : '✗'} ${esc(qq.why)}</p>` : ''}</div>`; }).join('')}
    ${answered === l.quiz.length ? `<div class="banner gap-l">${good === l.quiz.length ? '🌟 ' : ''}${good}/${l.quiz.length} ${L ? 'correctas' : 'bonnes réponses'}${st.done ? ' · ' + (L ? 'clase terminada' : 'cours terminé') + ' ✓' : ''}</div><button class="btn sm ghost gap-l" data-a="lessonRetry">${L ? 'Repetir el quiz' : 'Refaire le quiz'}</button>` : ''}
    <div class="row wrap gap-l" style="gap:8px">
      ${l.practice ? `<button class="btn" data-a="lessonPractice" data-v="${l.id}">🎮 ${L ? 'Practicar' : 'S\'entraîner'}</button>` : ''}
      ${next ? `<button class="btn ghost" data-a="lessonOpen" data-v="${next.id}">${L ? 'Siguiente' : 'Cours suivant'} ${I.arrow}</button>` : ''}
    </div>
  </section>
  <section class="block">
    <h3>🤔 ${L ? 'Una pregunta sobre esta clase' : 'Une question sur ce cours ?'}</h3>
    ${hasKey() ? `<div class="row"><input type="text" id="askIn" placeholder="${L ? 'Ej.: ¿por qué «estoy listo» y no «soy listo»?' : 'Ex. : pourquoi « estoy listo » et pas « soy listo » ?'}" value="${esc(ask?.q || '')}"><button class="btn" data-a="lessonAsk" data-v="${l.id}" ${ask?.busy ? 'disabled' : ''}>${ask?.busy ? '…' : (L ? 'Preguntar' : 'Demander')}</button></div>
      ${ask?.a || ask?.busy ? `<div class="soft gap-l l-answer tr" data-lang="fr" id="askOut" style="white-space:pre-wrap">${esc(ask.a || '…')}</div>` : ''}`
      : `<p class="small muted">${L ? 'Activa la IA para preguntarle a Claude.' : 'Active l\'IA pour poser tes questions à Claude.'}</p><button class="btn sm ghost" data-a="goAISettings">✨ ${L ? 'Activar la IA' : 'Activer l\'IA'}</button>`}
  </section>`;
}

window.LEARN_ACTIONS = {
  lessonOpen: v => { ui.tab = 'learn'; ui.lesson = v; ui.quiz = null; window.scrollTo(0, 0); },
  lessonClose: () => { ui.lesson = null; window.scrollTo(0, 0); },
  lessonRetry: () => { ui.quiz = null; },
  lessonAns: v => {
    const [qi, oi] = v.split(':').map(Number), l = lessonById(ui.lesson), q = quizState(l);
    if (q.ans[qi] != null) return false;
    q.ans[qi] = oi;
    if (Object.keys(q.ans).length === l.quiz.length) {
      const good = Object.values(q.ans).filter(a => a === 0).length, st = (lessonS()[l.id] ||= {});
      const first = !st.done;
      st.done = true; st.score = Math.max(st.score || 0, good); st.at = today(); save();
      if (first) addXP(15 + (good === l.quiz.length ? 5 : 0), 'Cours');
      if (good === l.quiz.length) confetti();
    }
  },
  lessonPractice: v => {
    const p = lessonById(v)?.practice; if (!p) return false;
    ui.tab = 'practice'; window.scrollTo(0, 0);
    if (p.game) { ui.sub.practice = 'games'; startGame(p.game); }
    else if (p.tense) { ui.sub.practice = 'drill'; ui.drill = { tenses: [p.tense], n: 0, table: false }; newDrill(); }
  },
  lessonAsk: async v => {
    const l = lessonById(v), qtext = $('#askIn')?.value.trim(); if (!qtext) return false;
    ui.ask = { id: v, q: qtext, a: '', busy: true }; render();
    const ctx = [l.intro, ...l.blocks.flatMap(b => b.items ? (Array.isArray(b.items[0]) ? b.items.map(x => x.join(' = ')) : b.items) : b.text ? [b.text] : b.rows ? b.rows.map(r => r.join(' | ')) : [])].join('\n');
    try {
      await aiStream(`Eres profesor de español (variante latinoamericana neutra) de un francófono que pasa de A2 a B1. ${PROFILE}
Responde EN FRANCÉS, de forma clara y breve (máximo 120 palabras), con 1 o 2 ejemplos en español latinoamericano. Sin markdown ni títulos: frases simples, y ejemplos entre comillas «…».
Clase actual: «${l.title}».
Contenido de la clase:
${ctx}`, [{ role: 'user', content: qtext }], d => { ui.ask.a += d; const el = $('#askOut'); if (el) el.textContent = ui.ask.a; }, 'low');
    } catch (e) { ui.ask.a = aiErrMsg(e); }
    ui.ask.busy = false; render();
    return false;
  }
};
