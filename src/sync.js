// Sincronizare în cloud (Firebase Auth + Firestore), local-first.
// Fiecare utilizator: users/{uid}/docs/{cheie} și users/{uid}/files/{id}[_cN]
import { initializeApp } from "firebase/app";
import { initializeAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, browserLocalPersistence, indexedDBLocalPersistence } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, setDoc, getDoc, onSnapshot, writeBatch } from "firebase/firestore";
import { firebaseConfig } from "./firebase-config.js";

const CHUNK = 900000;
let db, auth, user = null, unsub = null, ready = false, sent = {}, state = "off", pushT = null, lastErr = "", lastOk = null, firstT = null;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// --- starea aplicației -> documente ---
export function toDocs(ST) {
  const o = { settings: ST.settings, catalog: ST.catalog };
  for (const c of ST.clients || []) o["c_" + c.id] = c;
  for (const p of ST.projects || []) o["p_" + p.id] = p;
  for (const m of ST.models || []) o["m_" + m.id] = m;
  const out = {}; for (const k in o) out[k] = JSON.stringify(o[k]); return out;
}
export function applyDoc(ST, key, data, deleted) {
  const coll = { c_: "clients", p_: "projects", m_: "models" }[key.slice(0, 2)];
  if (key === "settings" || key === "catalog") { if (!deleted) ST[key] = data; return; }
  if (!coll) return;
  const id = key.slice(2), arr = ST[coll] = ST[coll] || [], i = arr.findIndex(x => x.id === id);
  if (deleted) { if (i >= 0) arr.splice(i, 1); }
  else if (i >= 0) arr[i] = data; else arr.push(data);
}

function chip() {
  let b = $("syncBtn");
  if (!b) { b = document.createElement("button"); b.id = "syncBtn"; b.className = "sm"; b.style.cssText = "margin-left:auto;white-space:nowrap"; const br = document.querySelector(".brand"); br && br.appendChild(b); b.onclick = openDlg; }
  const t = { off: "☁ Local (fără cont)", login: "☁ Conectează-te", sync: "☁ Sincronizez…", ok: "☁ Sincronizat", offline: "☁ Offline – salvat local", err: "☁ Eroare sincronizare", nocfg: "☁ Doar local" }[state];
  b.textContent = t; b.title = (user ? "Cont: " + user.email : "") + (lastErr ? "\n" + lastErr : "");
}
const setState = (s, err) => { state = s; if (err !== undefined) lastErr = err; if (s === "ok") { lastErr = ""; lastOk = new Date(); } chip(); };
const ERR = {
  "auth/configuration-not-found": "Logarea cu email și parolă nu e activată în Firebase (Authentication → Sign-in method → Email/Password).",
  "auth/invalid-credential": "Email sau parolă greșite.", "auth/email-already-in-use": "Există deja un cont cu acest email – apasă Conectare.",
  "auth/weak-password": "Parola trebuie să aibă minim 6 caractere.", "auth/invalid-email": "Email nevalid.",
  "auth/network-request-failed": "Nu există conexiune la internet.", "auth/too-many-requests": "Prea multe încercări – așteaptă câteva minute.",
  "permission-denied": "Baza de date refuză accesul: verifică în Firebase → Firestore Database → Rules că regulile sunt publicate.",
  "not-found": "Baza de date Firestore nu există: creeaz-o în Firebase → Firestore Database → Create database.",
  "unavailable": "Nu pot ajunge la baza de date (internet slab sau blocat). Datele rămân salvate local.",
  "failed-precondition": "Aplicația e deschisă de mai multe ori; închide celelalte ferestre și repornește.",
};
const errText = e => (e && (ERR[e.code] || (e.code ? e.code + ": " : "") + (e.message || ""))) || String(e);

function openDlg() {
  const body = $("dlgBody");
  if (!db) { body.innerHTML = `<h3>Sincronizare</h3><p>Sincronizarea nu e configurată în această versiune. Datele stau doar pe acest dispozitiv.</p>`; $("dlg").showModal(); return; }
  if (user) {
    const st = { ok: "Sincronizat", sync: "Se sincronizează…", offline: "Offline – datele sunt salvate local", err: "Eroare" }[state] || state;
    body.innerHTML = `<h3>Cont și sincronizare</h3><p>Conectat ca <b>${esc(user.email)}</b>.<br>Stare: <b>${esc(st)}</b>${lastOk ? ` · ultima sincronizare ${lastOk.toLocaleTimeString("ro-RO")}` : ""}</p>${lastErr ? `<div class="warn">${esc(lastErr)}</div>` : ""}<p>Proiectele, clienții, catalogul, setările și galeria de modele se sincronizează automat pe toate dispozitivele tale.</p>
      <div class="bar"><button id="syNow" class="pri">Sincronizează acum</button><button id="syOut" class="del">Deconectare</button></div><p class="note" id="syMsg"></p>`;
    $("dlg").showModal();
    $("syNow").onclick = async () => { sent = {}; await pushNow(true); $("syMsg").textContent = "Gata."; };
    $("syOut").onclick = async () => { await signOut(auth); $("dlg").close(); };
    return;
  }
  body.innerHTML = `<h3>Conectare</h3><p class="note">Folosește același email și aceeași parolă pe calculator și pe telefon.</p>
    <div class="grid"><div class="f"><label for="syE">Email</label><input id="syE" type="email" autocomplete="username"></div>
    <div class="f"><label for="syP">Parolă (minim 6 caractere)</label><input id="syP" type="password" autocomplete="current-password"></div></div>
    <div class="bar"><button id="syIn" class="pri">Conectare</button><button id="syUp">Creează cont</button><button id="syRe" class="sm">Am uitat parola</button></div><p class="note" id="syMsg"></p>`;
  $("dlg").showModal();
  const msg = t => $("syMsg").textContent = t, err = e => msg(errText(e));
  $("syIn").onclick = () => signInWithEmailAndPassword(auth, $("syE").value.trim(), $("syP").value).then(() => $("dlg").close()).catch(err);
  $("syUp").onclick = () => createUserWithEmailAndPassword(auth, $("syE").value.trim(), $("syP").value).then(() => $("dlg").close()).catch(err);
  $("syRe").onclick = () => sendPasswordResetEmail(auth, $("syE").value.trim()).then(() => msg("Ți-am trimis un email pentru resetarea parolei.")).catch(err);
}

const docsCol = () => collection(db, "users", user.uid, "docs");
const fileRef = id => doc(db, "users", user.uid, "files", id);

async function pushNow(force) {
  if (!user || !ready) return;
  const ST = window.MC_APP.state, cur = toDocs(ST), now = Date.now();
  let batch = writeBatch(db), n = 0, any = false;
  const flush = async () => { if (n) { await batch.commit(); batch = writeBatch(db); n = 0; } };
  for (const k in cur) if (force || sent[k] !== cur[k]) { batch.set(doc(docsCol(), k), { data: cur[k], updatedAt: now, deleted: false }); sent[k] = cur[k]; n++; any = true; if (n >= 400) await flush(); }
  for (const k in sent) if (!(k in cur)) { batch.set(doc(docsCol(), k), { data: "", updatedAt: now, deleted: true }); delete sent[k]; n++; any = true; }
  if (any) { setState(navigator.onLine ? "sync" : "offline"); try { await flush(); setState(navigator.onLine ? "ok" : "offline"); } catch (e) { console.error(e); setState("err", errText(e)); } }
}
function push() { clearTimeout(pushT); pushT = setTimeout(() => pushNow(false), 800); }

async function pushFile(id, rec) {
  if (!user) return;
  const s = JSON.stringify(rec), parts = Math.ceil(s.length / CHUNK);
  try {
    for (let i = 1; i < parts; i++) await setDoc(doc(db, "users", user.uid, "files", `${id}_c${i}`), { d: s.slice(i * CHUNK, (i + 1) * CHUNK) });
    await setDoc(fileRef(id), { d: s.slice(0, CHUNK), parts, updatedAt: Date.now() });
  } catch (e) { console.error("pushFile", e); }
}
async function fetchFile(id) {
  if (!user) return null;
  try {
    const f = await getDoc(fileRef(id)); if (!f.exists()) return null;
    let s = f.data().d; for (let i = 1; i < (f.data().parts || 1); i++) { const c = await getDoc(doc(db, "users", user.uid, "files", `${id}_c${i}`)); s += c.data().d; }
    return JSON.parse(s);
  } catch (e) { console.error("fetchFile", e); return null; }
}

async function start() {
  // prima conectare: ce e în cloud câștigă; ce există doar local se urcă
  ready = false; setState("sync");
  let first = true;
  clearTimeout(firstT); firstT = setTimeout(() => { if (first) setState("err", "Baza de date nu răspunde de 25 de secunde. Verifică internetul și, în Firebase, că Firestore Database este creată și are regulile publicate."); }, 25000);
  unsub = onSnapshot(docsCol(), { includeMetadataChanges: false }, async snap => {
    const changes = snap.docChanges().filter(c => !c.doc.metadata.hasPendingWrites);
    const remote = {};
    for (const c of changes) { const v = c.doc.data(); remote[c.doc.id] = v; }
    const keys = Object.keys(remote).filter(k => remote[k].deleted ? k in sent || first : sent[k] !== remote[k].data);
    if (keys.length) await window.MC_APP.applyRemote(ST => { for (const k of keys) { const v = remote[k]; applyDoc(ST, k, v.deleted ? null : JSON.parse(v.data), v.deleted); if (v.deleted) delete sent[k]; else sent[k] = v.data; } });
    if (first) {
      first = false; ready = true; clearTimeout(firstT);
      // urcă ce există doar local (inclusiv fișierele)
      await pushNow(false);
      const files = await window.MC_APP.allFiles();
      const have = new Set(); try { /* fișierele deja în cloud nu se reurcă */ } catch (e) {}
      for (const id in files) { const f = await getDoc(fileRef(id)).catch(() => null); if (!f || !f.exists()) await pushFile(id, files[id]); }
    }
    setState(navigator.onLine ? "ok" : "offline");
  }, e => { console.error(e); clearTimeout(firstT); setState("err", errText(e)); });
}

export function initSync() {
  window.MC_SYNC = { push, pushFile, fetchFile };
  if (!firebaseConfig.apiKey) { setState("nocfg"); window.MC_SYNC = null; return; }
  const app = initializeApp(firebaseConfig);
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  // fără ferestre pop-up (nu merg în aplicația Android / Windows)
  auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  addEventListener("online", () => setState(user ? "ok" : state)); addEventListener("offline", () => user && setState("offline"));
  setState("login");
  onAuthStateChanged(auth, u => {
    if (unsub) { unsub(); unsub = null; }
    user = u; sent = {};
    if (u) start(); else setState("login");
  });
}
