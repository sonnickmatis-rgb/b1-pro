/* B1 Pro — synchronisation entre appareils via un gist GitHub secret.
   Fusion à trois versions : la dernière version synchronisée (base), celle de cet appareil et celle du compte. */
'use strict';

const GH = 'https://api.github.com';
const SYNC_FILE = 'b1pro-sync.json';
const SYNC_SECTIONS = ['lessons', 'xp', 'time', 'game', 'days', 'cards', 'cardLog', 'inbox', 'weekly', 'evalg', 'errors', 'deliv', 'answers', 'agencies', 'milestones', 'rodage', 'shadow', 'convoTheme', 'intensive', 'recovery', 'settings', 'writing', 'chat', 'ai'];
// Réglages propres à chaque appareil (les voix diffèrent entre iPhone et ordinateur)
const LOCAL_SETTINGS = ['voice', 'vocalMode', 'transcribe'];
const syncS = () => (S.sync ||= { token: '', gistId: '', base: null, last: 0, login: '', error: '' });
const J = x => JSON.stringify(x ?? null);
const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);

// Ce qui est envoyé : jamais la clé Claude ni la clé GitHub, ni les réglages propres à l'appareil
function syncPayload() {
  const o = {};
  for (const k of SYNC_SECTIONS) if (S[k] !== undefined) o[k] = clone(S[k]);
  if (o.ai) delete o.ai.key;
  if (o.settings) LOCAL_SETTINGS.forEach(k => delete o.settings[k]);
  return o;
}
function applySynced(data) {
  const key = S.ai?.key || '', keep = {};
  LOCAL_SETTINGS.forEach(k => { if (S.settings?.[k] !== undefined) keep[k] = S.settings[k]; });
  for (const k of SYNC_SECTIONS) if (data[k] !== undefined) S[k] = clone(data[k]);
  S.ai = Object.assign({ key: '', model: 'claude-opus-5-5', limit: 5, spend: {}, tips: {} }, S.ai || {}, { key });
  S.settings = Object.assign({ lang: 'auto', newPerDay: 10, name: 'Matis', theme: 'auto', cardMode: 'oral', cardDir: 'fr', drillMode: 'oral' }, S.settings || {}, keep);
}

// ---------- Fusion ----------
// Identité stable d'une carte entre appareils (les identifiants internes diffèrent d'un appareil à l'autre)
const cardKey = c => c.pk ? 'p' + c.pk : (c.mine || c.ord == null) ? 'm' + c.id : 's' + c.ord;
function mergeKeyed(base = [], loc = [], rem = [], keyFn, pick) {
  const B = new Map((base || []).map(x => [keyFn(x), x])), L = new Map((loc || []).map(x => [keyFn(x), x])), R = new Map((rem || []).map(x => [keyFn(x), x]));
  const out = [];
  for (const k of new Set([...L.keys(), ...R.keys()])) {
    const b = B.get(k), l = L.get(k), r = R.get(k);
    if (l && r) { const lc = J(l) !== J(b), rc = J(r) !== J(b); out.push(lc && rc ? pick(l, r) : rc ? r : l); }
    else if (l) { if (!(b && J(l) === J(b))) out.push(l); }   // absent ailleurs : supprimé là-bas, sauf si modifié ici
    else if (r) { if (!(b && J(r) === J(b))) out.push(r); }
  }
  return out;
}
function mergeObj(base, loc, rem) {
  base = isObj(base) ? base : {}; loc = isObj(loc) ? loc : {}; rem = isObj(rem) ? rem : {};
  const out = {};
  for (const k of new Set([...Object.keys(loc), ...Object.keys(rem), ...Object.keys(base)])) {
    const v = J(loc[k]) !== J(base[k]) ? loc[k] : rem[k];   // une modification locale l'emporte, sinon la version du compte
    if (v !== undefined) out[k] = v;
  }
  return out;
}
function mergeDays(b = {}, l = {}, r = {}) {
  const out = {};
  for (const d of new Set([...Object.keys(l || {}), ...Object.keys(r || {})])) {
    const bd = b?.[d] || {}, ld = l?.[d], rd = r?.[d];
    if (ld && rd) out[d] = { mode: J(ld.mode) !== J(bd.mode) ? ld.mode : rd.mode, done: mergeObj(bd.done, ld.done, rd.done) };
    else out[d] = clone(ld || rd);
  }
  return out;
}
function maxNumObj(a = {}, b = {}) { const o = { ...(a || {}) }; for (const [k, v] of Object.entries(b || {})) o[k] = Math.max(o[k] || 0, v || 0); return o; }
function mergeAll(b, l, r) {
  b = b || {};
  const o = {};
  o.cards = mergeKeyed(b.cards, l.cards, r.cards, cardKey, (x, y) => (y.u || 0) > (x.u || 0) ? y : x);
  o.errors = mergeKeyed(b.errors, l.errors, r.errors, x => x.id, (x, y) => (y.n || 1) > (x.n || 1) ? y : x);
  o.inbox = mergeKeyed(b.inbox, l.inbox, r.inbox, x => x.id, x => x);
  o.agencies = mergeKeyed(b.agencies, l.agencies, r.agencies, x => (x.name || '').toLowerCase(), x => x);
  o.days = mergeDays(b.days, l.days, r.days);
  o.cardLog = {};
  for (const d of new Set([...Object.keys(l.cardLog || {}), ...Object.keys(r.cardLog || {})])) {
    const x = l.cardLog?.[d] || {}, y = r.cardLog?.[d] || {};
    o.cardLog[d] = { rev: Math.max(x.rev || 0, y.rev || 0), new: Math.max(x.new || 0, y.new || 0) };
  }
  o.xp = maxNumObj(l.xp, r.xp);
  o.time = {};
  for (const d of new Set([...Object.keys(l.time || {}), ...Object.keys(r.time || {})])) o.time[d] = maxNumObj(l.time?.[d], r.time?.[d]);
  if (l.game || r.game) {
    const lg = l.game || {}, rg = r.game || {};
    o.game = { ...mergeObj(b.game, lg, rg), best: maxNumObj(lg.best, rg.best), frozen: { ...(rg.frozen || {}), ...(lg.frozen || {}) }, stamps: { ...(rg.stamps || {}), ...(lg.stamps || {}) }, challenge: { ...(rg.challenge || {}), ...(lg.challenge || {}) }, taskXP: { ...(rg.taskXP || {}), ...(lg.taskXP || {}) } };
  }
  o.ai = { ...mergeObj(b.ai, l.ai, r.ai), spend: maxNumObj(l.ai?.spend, r.ai?.spend), tips: { ...(r.ai?.tips || {}), ...(l.ai?.tips || {}) } };
  for (const k of ['lessons', 'weekly', 'evalg', 'deliv', 'answers', 'milestones', 'rodage', 'shadow', 'convoTheme', 'settings', 'writing', 'intensive', 'chat', 'recovery']) {
    if (isObj(l[k]) || isObj(r[k])) o[k] = mergeObj(b[k], l[k], r[k]);
    else o[k] = J(l[k]) !== J(b[k]) ? l[k] : r[k];
  }
  return o;
}

// ---------- GitHub ----------
async function gh(path, opts = {}) {
  const res = await fetch(GH + path, { ...opts, headers: { Authorization: 'Bearer ' + syncS().token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) } });
  if (!res.ok) { const e = new Error('GitHub ' + res.status); e.status = res.status; throw e; }
  return res.status === 204 ? null : res.json();
}
async function findGist() {
  for (let page = 1; page <= 5; page++) {
    const list = await gh(`/gists?per_page=100&page=${page}`);
    const g = list.find(x => x.files && x.files[SYNC_FILE]);
    if (g) return g.id;
    if (list.length < 100) break;
  }
  return '';
}
async function readGist(id) {
  const g = await gh('/gists/' + id);
  const f = g.files?.[SYNC_FILE]; if (!f) return null;
  const txt = f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
  return JSON.parse(txt);
}
async function writeGist(data) {
  const s = syncS();
  const files = { [SYNC_FILE]: { content: JSON.stringify({ v: 1, at: Date.now(), data }) } };
  if (s.gistId) await gh('/gists/' + s.gistId, { method: 'PATCH', body: JSON.stringify({ files }) });
  else { const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'B1 Pro – synchronisation (privé)', public: false, files }) }); s.gistId = g.id; }
}
function syncErrText(e) {
  if (!navigator.onLine) return 'Pas de connexion : la synchro reprendra plus tard.';
  if (e.status === 401) return 'Clé GitHub invalide ou expirée : recrée-la et colle-la à nouveau.';
  if (e.status === 403 || e.status === 404) return 'La clé GitHub n\'a pas l\'autorisation « gist ».';
  return 'Erreur de synchro : ' + (e.message || e);
}

// ---------- Cycle de synchro ----------
let syncing = false, syncTimer = null, pendingRemote = null;
function scheduleSync() {
  if (!S.sync?.token || syncing) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), 15000);
}
async function syncNow(manual) {
  const s = syncS();
  if (!s.token || syncing) return;
  if (!navigator.onLine) { if (manual) toast('Pas de connexion'); return; }
  // Pendant une révision de cartes, on attend la fin pour ne pas changer les cartes à l'écran
  if (ui.review && !manual) { clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), 15000); return; }
  syncing = true; clearTimeout(syncTimer);
  if (manual) toast('Synchronisation…');
  try {
    if (!s.gistId) s.gistId = await findGist();
    const doc = s.gistId ? await readGist(s.gistId) : null;
    const remote = doc?.data || null, local = syncPayload();
    if (remote && !s.base) { syncing = false; firstSyncChoice(remote, doc.at); return; }
    const merged = remote ? mergeAll(s.base ? JSON.parse(s.base) : {}, local, remote) : local;
    const changedHere = J(merged) !== J(local);
    if (changedHere) applySynced(merged);
    if (!remote || J(merged) !== J(remote)) await writeGist(merged);
    s.base = J(merged); s.last = Date.now(); s.error = '';
    localStorage.setItem(KEY, JSON.stringify(S));
    if (manual) toast('Synchronisé ✓');
    if (changedHere || manual) render();
  } catch (e) {
    s.error = syncErrText(e);
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {}
    if (manual) toast(s.error);
  }
  syncing = false;
}
function firstSyncChoice(remote, at) {
  pendingRemote = remote;
  const when = at ? new Date(at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '?';
  const nCards = (remote.cards || []).filter(c => c.reps > 0).length, nDays = Object.keys(remote.days || {}).length;
  modal(`<h3>Données déjà synchronisées</h3>
    <p>Ton compte contient une progression (dernière mise à jour : <b>${esc(when)}</b> · ${nDays} jours suivis · ${nCards} cartes révisées).</p>
    <p class="small muted">Sur un nouvel appareil, choisis « Récupérer ». « Garder cet appareil » remplace la progression du compte par celle d'ici.</p>
    <div class="stack gap-l"><button class="btn block-w" data-a="syncTakeRemote">Récupérer ma progression</button>
    <button class="btn ghost block-w" data-a="syncKeepLocal">Garder cet appareil et remplacer le compte</button></div>`);
}

// ---------- Réglages ----------
function vSyncSettings() {
  const s = syncS();
  if (!s.token) return `<h3 id="syncSettings">Synchronisation téléphone ↔ ordinateur</h3>
    <p class="small muted" style="margin-top:-4px">Ta progression est enregistrée dans un fichier secret sur ton compte GitHub. Chaque appareil le récupère à l'ouverture.</p>
    <ol class="small" style="padding-left:18px">
      <li>Ouvre <a href="https://github.com/settings/tokens/new?scopes=gist&description=B1%20Pro%20sync" target="_blank" rel="noopener"><b>cette page GitHub</b></a> (connecté à ton compte) : la case « gist » est déjà cochée.</li>
      <li>Choisis une expiration (par ex. « No expiration » ou 1 an), puis <b>Generate token</b>.</li>
      <li>Copie la clé (elle commence par <code>ghp_</code>) et colle-la ici, <b>sur chaque appareil</b>.</li></ol>
    <div class="row"><input type="password" id="syncTok" autocomplete="off" placeholder="ghp_…"><button class="btn" data-a="syncEnable">Activer</button></div>`;
  const last = s.last ? new Date(s.last).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : 'jamais';
  return `<h3 id="syncSettings">Synchronisation téléphone ↔ ordinateur</h3>
    <div class="soft small stack"><div><b style="color:var(--sage-ink)">●</b> Active${s.login ? ' · compte <b>' + esc(s.login) + '</b>' : ''}</div><div>Dernière synchro : ${esc(last)}</div></div>
    ${s.error ? `<div class="banner warn gap-l small">${esc(s.error)}</div>` : ''}
    <div class="row wrap gap-l" style="gap:8px"><button class="btn sm" data-a="syncManual">Synchroniser maintenant</button><button class="btn sm ghost" style="color:var(--bad)" data-a="syncDisable">Désactiver</button></div>
    <p class="small muted">Synchronisé : cartes, routine, bilans, réponses, erreurs, candidatures, conversation. Restent sur chaque appareil : les vocaux (fichiers audio), la voix choisie, et les clés (Claude et GitHub) à coller une fois par appareil.</p>`;
}

window.SYNC_ACTIONS = {
  syncEnable: async () => {
    const tok = $('#syncTok')?.value.trim(); if (!tok) return false;
    const s = syncS(); s.token = tok;
    try { const u = await gh('/user'); s.login = u.login; }
    catch (e) { s.token = ''; toast(syncErrText(e)); return false; }
    s.gistId = ''; s.base = null; s.error = '';
    localStorage.setItem(KEY, JSON.stringify(S));
    await syncNow(true); render();
    return false;
  },
  syncManual: () => { syncNow(true); return false; },
  syncDisable: () => { if (!confirm('Désactiver la synchro sur cet appareil ? Tes données restent ici et sur ton compte.')) return false; Object.assign(syncS(), { token: '', gistId: '', base: null, last: 0, error: '' }); save(); },
  syncTakeRemote: () => { const s = syncS(); applySynced(pendingRemote); s.base = J(pendingRemote); s.last = Date.now(); pendingRemote = null; localStorage.setItem(KEY, JSON.stringify(S)); closeModal(); toast('Progression récupérée ✓'); },
  syncKeepLocal: async () => {
    const s = syncS(), local = syncPayload(); closeModal();
    try { await writeGist(local); s.base = J(local); s.last = Date.now(); s.error = ''; localStorage.setItem(KEY, JSON.stringify(S)); toast('Compte mis à jour ✓'); }
    catch (e) { s.error = syncErrText(e); toast(s.error); }
    pendingRemote = null; render(); return false;
  }
};
