/* B1 Pro — traduction d'un mot au toucher (téléphone) ou au survol (ordinateur).
   Les zones traduisibles portent la classe « tr » et data-lang="es" ou "fr". Traduction vers l'autre langue, mot seul. */
'use strict';

const dictS = () => (S.dict ||= {});
const WORD_RE = /([A-Za-zÀ-ÖØ-öø-ÿñÑ]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿñÑ]+)?)/g;

// Découpe le texte des zones « tr » en mots touchables (une seule fois par élément)
function wrapWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest('.w, button, textarea, input, svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const parts = n.nodeValue.split(WORD_RE);
    if (parts.length < 2) continue;
    const frag = document.createDocumentFragment();
    parts.forEach((p, i) => {
      if (i % 2 === 1 && p.length > 1) { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); }
      else if (p) frag.appendChild(document.createTextNode(p));
    });
    n.parentNode.replaceChild(frag, n);
  }
}
function enhanceTr(scope = document) {
  scope.querySelectorAll('.tr:not([data-trd])').forEach(el => { el.dataset.trd = '1'; wrapWords(el); });
}

// ---------- Bulle de traduction ----------
let trPop = null, trTarget = null, hoverT = null, hideT = null;
function hideTr() { trPop?.remove(); trPop = null; trTarget?.classList.remove('w-on'); trTarget = null; }
function placePop(span) {
  const r = span.getBoundingClientRect(), p = trPop.getBoundingClientRect();
  let x = r.left + r.width / 2 - p.width / 2, y = r.top - p.height - 8;
  x = Math.max(8, Math.min(innerWidth - p.width - 8, x));
  if (y < 8) { y = r.bottom + 8; trPop.classList.add('below'); }
  trPop.style.left = x + 'px'; trPop.style.top = y + 'px';
}
function contextOf(span) { return (span.closest('.tr')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 300); }
async function showTr(span) {
  if (trTarget === span && trPop) return;
  hideTr();
  const word = span.textContent.trim(), lang = span.closest('[data-lang]')?.dataset.lang || 'es';
  const to = lang === 'es' ? 'fr' : 'es', key = lang + '|' + word.toLowerCase();
  trTarget = span; span.classList.add('w-on');
  trPop = document.createElement('div'); trPop.className = 'tr-pop';
  const paint = (txt, cls = '') => {
    if (!trPop) return;
    trPop.innerHTML = `<span class="tr-flag">${to === 'fr' ? '🇫🇷' : '🇲🇽'}</span><b class="${cls}">${esc(txt)}</b>${cls ? '' : `<button class="tr-say" data-a="speak" data-v="${esc(to === 'es' ? txt : word)}" aria-label="Écouter">${I.speak}</button>`}`;
    placePop(span);
  };
  document.body.appendChild(trPop);
  const cached = dictS()[key];
  if (cached) { paint(cached); return; }
  if (!hasKey()) { paint('Active l\'IA pour traduire (Suivi → Réglages → IA)', 'muted'); return; }
  paint('…', 'muted');
  try {
    const target = to === 'fr' ? 'francés' : 'español latinoamericano';
    const j = await aiJSON(
      `Eres un diccionario bilingüe francés-español. Traduce SOLO la palabra indicada al ${target}, según su sentido en la frase. Da únicamente la traducción: 1 a 3 palabras, en minúsculas salvo nombres propios, sin explicación, sin conjugación, sin análisis.`,
      `Palabra: «${word}» (${lang === 'es' ? 'español' : 'francés'})\nFrase: «${contextOf(span)}»`,
      obj({ traduccion: STR_T }), 'low');
    const tr = (j.traduccion || '').trim();
    if (tr) { dictS()[key] = tr; saveQuiet(); }
    if (trTarget === span) paint(tr || '?');
  } catch (e) { if (trTarget === span) paint(aiErrMsg(e), 'muted'); }
}

// Toucher un mot (téléphone et ordinateur)
document.addEventListener('click', e => {
  const w = e.target.closest('.w');
  if (w) { e.stopPropagation(); showTr(w); return; }
  if (!e.target.closest('.tr-pop')) hideTr();
}, true);
// Survol avec la souris (ordinateur) : petite attente pour ne pas traduire en passant
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
document.addEventListener('mouseover', e => {
  if (!finePointer.matches) return;
  const w = e.target.closest('.w');
  if (w) { clearTimeout(hideT); clearTimeout(hoverT); hoverT = setTimeout(() => showTr(w), 450); return; }
  if (e.target.closest('.tr-pop')) { clearTimeout(hideT); return; }
  clearTimeout(hoverT);
  if (trPop) { clearTimeout(hideT); hideT = setTimeout(hideTr, 350); }
});
addEventListener('scroll', () => { if (trPop) hideTr(); }, { passive: true, capture: true });
// Les zones traduisibles apparaissent à chaque rendu et à chaque fenêtre ouverte
new MutationObserver(() => enhanceTr()).observe(document.body, { childList: true, subtree: true });
