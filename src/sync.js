// Sincronizare în cloud (Firebase Auth + Firestore), local-first.
// Fiecare utilizator: users/{uid}/docs/{cheie} și users/{uid}/files/{id}[_cN]
import { initializeApp } from "firebase/app";
import { initializeAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, browserLocalPersistence, indexedDBLocalPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithCredential, signInWithPopup, deleteUser } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, setDoc, getDoc, getDocFromServer, getDocs, onSnapshot, writeBatch } from "firebase/firestore";
import { firebaseConfig } from "./firebase-config.js";

const CHUNK = 900000;
let db, auth, user = null, unsub = null, ready = false, state = "off", pushT = null, lastErr = "", lastOk = null, firstT = null;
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
  "auth/network-request-failed": "Nu există conexiune la internet.", "auth/popup-closed-by-user": "Ai închis fereastra Google înainte de logare.",
  "auth/account-exists-with-different-credential": "Există deja un cont cu acest email: conectează-te cu email și parolă.", "auth/operation-not-allowed": "Logarea cu Google nu e activată în Firebase (Authentication → Sign-in method → Google).", "auth/too-many-requests": "Prea multe încercări – așteaptă câteva minute.",
  "permission-denied": "Baza de date refuză accesul: verifică în Firebase → Firestore Database → Rules că regulile sunt publicate.",
  "not-found": "Baza de date Firestore nu există: creeaz-o în Firebase → Firestore Database → Create database.",
  "unavailable": "Nu pot ajunge la baza de date (internet slab sau blocat). Datele rămân salvate local.",
  "failed-precondition": "Aplicația e deschisă de mai multe ori; închide celelalte ferestre și repornește.",
};
// logarea cu Google: pe telefon cu fereastra nativă Android, pe Windows în browser, pe web cu fereastră Google
async function googleLogin() {
  if (window.MC_NATIVE === "android") {
    const { FirebaseAuthentication } = await import("@capacitor-firebase/authentication");
    const r = await FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
    const t = r && r.credential && r.credential.idToken; if (!t) throw new Error("Google nu a trimis datele contului.");
    return signInWithCredential(auth, GoogleAuthProvider.credential(t));
  }
  if (window.MC_ELECTRON && window.MC_ELECTRON.googleSignIn) {
    const t = await window.MC_ELECTRON.googleSignIn();
    return signInWithCredential(auth, GoogleAuthProvider.credential(t));
  }
  return signInWithPopup(auth, new GoogleAuthProvider());
}
const errText = e => (e && (ERR[e.code] || (e.code ? e.code + ": " : "") + (e.message || ""))) || String(e);

function openDlg() {
  const body = $("dlgBody");
  if (!db) { body.innerHTML = `<h3>Sincronizare</h3><p>Sincronizarea nu e configurată în această versiune. Datele stau doar pe acest dispozitiv.</p>`; $("dlg").showModal(); return; }
  if (user) {
    const st = { ok: "Sincronizat", sync: "Se sincronizează…", offline: "Offline – datele sunt salvate local", err: "Eroare" }[state] || state;
    body.innerHTML = `<h3>Cont și sincronizare</h3><p>Conectat ca <b>${esc(user.email)}</b>.<br>Stare: <b>${esc(st)}</b>${lastOk ? ` · ultima sincronizare ${lastOk.toLocaleTimeString("ro-RO")}` : ""}</p>${lastErr ? `<div class="warn">${esc(lastErr)}</div>` : ""}<p>Proiectele, clienții, catalogul, setările și galeria de modele se sincronizează automat pe toate dispozitivele tale.</p>
      <div class="bar"><button id="syNow" class="pri">Sincronizează acum</button><button id="syOut">Deconectare</button></div><p class="note" id="syMsg"></p>
      <details style="margin-top:14px"><summary>Șterge contul</summary><p class="note">Se șterg contul și toate datele lui din cloud (proiecte, clienți, catalog, fișiere). Datele de pe acest dispozitiv rămân. Nu se poate anula.</p><div class="bar"><button id="syDel" class="del">Șterge contul și datele din cloud</button></div></details>`;
    $("dlg").showModal();
    $("syNow").onclick = async () => { await pushNow(); $("syMsg").textContent = lastErr || "Gata."; };
    $("syOut").onclick = async () => { await signOut(auth); $("dlg").close(); };
    // ștergerea contului cerută de Google Play: datele din cloud, apoi contul; local nu se atinge nimic
    let armat = false;
    $("syDel").onclick = async () => {
      const b = $("syDel"); if (!armat) { armat = true; b.textContent = "Apasă încă o dată: ștergere definitivă"; return; }
      b.disabled = true; $("syMsg").textContent = "Șterg datele din cloud…";
      try {
        for (const col of [docsCol(), collection(db, "users", user.uid, "files")]) {
          const all = (await getDocs(col)).docs;
          for (let i = 0; i < all.length; i += 400) { const wb = writeBatch(db); all.slice(i, i + 400).forEach(d => wb.delete(d.ref)); await wb.commit(); }
        }
        if (metaKey) localStorage.removeItem(metaKey);
        await deleteUser(auth.currentUser);
        $("dlg").close(); window.MC_APP && window.MC_APP.toast("Contul și datele din cloud au fost șterse");
      } catch (e) {
        b.disabled = false; armat = false; b.textContent = "Șterge contul și datele din cloud";
        $("syMsg").textContent = e && e.code === "auth/requires-recent-login" ? "Datele din cloud sunt șterse. Pentru contul în sine, Google cere o logare recentă: deconectează-te, conectează-te din nou și apasă iar „Șterge contul”." : errText(e);
      }
    };
    return;
  }
  body.innerHTML = `<h3>Conectare</h3><div class="bar"><button id="syG" class="pri">Conectează-te cu Google</button></div><p class="note">Sau cu email și parolă. Folosește același cont pe calculator și pe telefon.</p>
    <div class="grid"><div class="f"><label for="syE">Email</label><input id="syE" type="email" autocomplete="username"></div>
    <div class="f"><label for="syP">Parolă (minim 6 caractere)</label><input id="syP" type="password" autocomplete="current-password"></div></div>
    <div class="bar"><button id="syIn" class="pri">Conectare</button><button id="syUp">Creează cont</button><button id="syRe" class="sm">Am uitat parola</button></div><p class="note" id="syMsg"></p><p class="note"><a href="https://alexcrs-dev.github.io/metcon-garduri/confidentialitate.html" target="_blank" rel="noopener">Politica de confidențialitate</a></p>`;
  $("dlg").showModal();
  const msg = t => $("syMsg").textContent = t, err = e => msg(errText(e));
  $("syIn").onclick = () => signInWithEmailAndPassword(auth, $("syE").value.trim(), $("syP").value).then(() => $("dlg").close()).catch(err);
  $("syUp").onclick = () => createUserWithEmailAndPassword(auth, $("syE").value.trim(), $("syP").value).then(() => $("dlg").close()).catch(err);
  $("syG").onclick = () => { msg(window.MC_ELECTRON ? "Continuă logarea în browserul care s-a deschis…" : "Se deschide Google…"); googleLogin().then(() => $("dlg").close()).catch(e => msg(/cancel|anulat|12501|16:/i.test(String(e && e.message)) ? "Logarea cu Google a fost anulată." : errText(e))); };
  $("syRe").onclick = () => sendPasswordResetEmail(auth, $("syE").value.trim()).then(() => msg("Ți-am trimis un email pentru resetarea parolei.")).catch(err);
}

const docsCol = () => collection(db, "users", user.uid, "docs");
const fileRef = id => doc(db, "users", user.uid, "files", id);

// ---------- îmbinare a două modificări simultane (pe câmpuri și pe elemente) ----------
const J = JSON.stringify, isObj = o => o && typeof o === "object" && !Array.isArray(o);
export function merge3(b, l, r) {
  if (J(l) === J(r)) return l;
  if (J(l) === J(b)) return r;
  if (J(r) === J(b)) return l;
  if (isObj(l) && isObj(r)) {
    const o = {}, bb = isObj(b) ? b : {};
    for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
      if (!(k in l) && k in bb && J(bb[k]) === J(r[k])) continue;   // șters local
      if (!(k in r) && k in bb && J(bb[k]) === J(l[k])) continue;   // șters la distanță
      o[k] = merge3(bb[k], k in l ? l[k] : r[k], k in r ? r[k] : l[k]);
    }
    return o;
  }
  const byId = a => Array.isArray(a) && a.every(x => isObj(x) && x.id);
  if (byId(l) && byId(r)) {
    const B = new Map((Array.isArray(b) ? b : []).filter(x => x && x.id).map(x => [x.id, x])), L = new Map(l.map(x => [x.id, x])), R = new Map(r.map(x => [x.id, x]));
    const ids = [...l.map(x => x.id), ...r.map(x => x.id).filter(id => !L.has(id))], out = [];
    for (const id of ids) {
      if (!L.has(id) && B.has(id)) continue;            // șters local
      if (!R.has(id) && B.has(id) && J(B.get(id)) === J(L.get(id))) continue;   // șters la distanță
      out.push(L.has(id) && R.has(id) ? merge3(B.get(id), L.get(id), R.get(id)) : (L.get(id) || R.get(id)));
    }
    return out;
  }
  return r;   // valori simple modificate pe ambele părți: câștigă cea mai nouă
}

// ---------- motorul de sincronizare ----------
// known[k] = JSON-ul versiunii pe care o are dispozitivul; rev[k] = ora (ms) a acelei versiuni;
// dirty[k] = ora modificării locale încă netrimise. O versiune primită se aplică doar dacă e mai nouă.
const DEV = (() => { try { let d = localStorage.getItem("mc-device"); if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem("mc-device", d); } return d; } catch (e) { return "dev" + Date.now(); } })();
let known = {}, rev = {}, dirty = {}, metaKey = null;
const loadMeta = () => { try { const m = JSON.parse(localStorage.getItem(metaKey) || "null"); if (m) { known = m.known || {}; rev = m.rev || {}; return true; } } catch (e) {} known = {}; rev = {}; return false; };
let metaT; const saveMeta = () => { clearTimeout(metaT); metaT = setTimeout(() => { try { localStorage.setItem(metaKey, JSON.stringify({ known, rev })); } catch (e) {} }, 300); };

function markDirty() {
  const cur = toDocs(window.MC_APP.state), now = Date.now();
  for (const k in cur) if (cur[k] !== known[k] && !dirty[k]) dirty[k] = now;
  for (const k in known) if (!(k in cur) && !dirty[k]) dirty[k] = now;
  return cur;
}
let pushing = false, again = false;
async function pushNow() {
  if (!user || !ready) return;
  if (pushing) { again = true; return; }
  pushing = true;
  try {
    const cur = markDirty(), keys = Object.keys(dirty);
    if (keys.length) {
      setState(navigator.onLine ? "sync" : "offline");
      for (let i = 0; i < keys.length; i += 400) {
        const batch = writeBatch(db), part = keys.slice(i, i + 400), stamp = {};
        for (const k of part) { const t = dirty[k], del = !(k in cur); stamp[k] = [t, del ? null : cur[k]]; batch.set(doc(docsCol(), k), { data: del ? "" : cur[k], updatedAt: t, deleted: del, device: DEV }); }
        await batch.commit();
        for (const k of part) { const [t, v] = stamp[k]; if (dirty[k] === t) delete dirty[k]; if (v === null) delete known[k]; else known[k] = v; rev[k] = t; }
      }
      saveMeta();
    }
    setState(navigator.onLine ? "ok" : "offline");
  } catch (e) { console.error(e); setState("err", errText(e)); }
  pushing = false;
  if (again) { again = false; pushNow(); }
}
function push() { if (!user || !ready) return; markDirty(); clearTimeout(pushT); pushT = setTimeout(pushNow, 250); }
window.addEventListener("beforeunload", () => { if (Object.keys(dirty).length) pushNow(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) pushNow(); });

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

// întrebare la prima conectare a unui dispozitiv care are date ce nu sunt în cloud
function askLocalOnly(list) {
  return new Promise(res => {
    const body = $("dlgBody"), d = $("dlg");
    body.innerHTML = `<h3>Date doar pe acest dispozitiv</h3><p>În cont există deja date. Pe acest dispozitiv mai sunt <b>${list.length}</b> elemente care nu sunt în cloud:</p>
      <ul>${list.slice(0, 12).map(x => `<li>${esc(x)}</li>`).join("")}${list.length > 12 ? `<li>… și încă ${list.length - 12}</li>` : ""}</ul>
      <div class="bar"><button class="pri" id="syKeep">Le urc și pe ele în cont</button><button id="syDrop">Nu, păstrez doar ce e în cont</button></div>`;
    if (!d.open) d.showModal();
    $("syKeep").onclick = () => { d.close(); res(true); };
    $("syDrop").onclick = () => { d.close(); res(false); };
  });
}
const label = (k, j) => { try { const o = JSON.parse(j); return k.startsWith("p_") ? `Proiect ${o.nr} – ${o.clientName || "fără client"}` : k.startsWith("c_") ? `Client ${o.name}` : k.startsWith("m_") ? `Model ${o.name}` : k; } catch (e) { return k; } };

async function start() {
  ready = false; setState("sync"); dirty = {};
  metaKey = "mc-sync-" + user.uid;
  const hadMeta = loadMeta();
  if (hadMeta) markDirty();   // modificări făcute offline de la ultima sesiune
  let first = true;
  clearTimeout(firstT); firstT = setTimeout(async () => {
    if (!first) return;
    // diagnostic: o citire directă de pe server arată motivul exact
    let why = "";
    try { await Promise.race([getDocFromServer(doc(docsCol(), "settings")), new Promise((_, r) => setTimeout(() => r({ code: "timeout" }), 12000))]); why = "Serverul răspunde la citire, dar actualizările în timp real nu ajung (rețea care blochează conexiunile lungi)."; }
    catch (e) { why = e.code === "timeout" ? "Serverul Firestore nu răspunde deloc. Cel mai probabil baza de date nu e creată (Firestore Database → Create database, ediția Standard, ID „(default)”)." : errText(e) + (e.message ? " [" + e.message.slice(0, 160) + "]" : ""); }
    if (first) setState("err", why);
  }, 15000);
  unsub = onSnapshot(docsCol(), { includeMetadataChanges: false }, async snap => {
    const apply = [];
    for (const c of snap.docChanges()) {
      if (c.doc.metadata.hasPendingWrites) continue;
      const k = c.doc.id, v = c.doc.data(); if (!v) continue;
      const t = v.updatedAt || 0;
      if (v.device === DEV && t <= (rev[k] || 0)) continue;   // propria mea scriere
      if (t <= (rev[k] || 0)) continue;                       // am deja o versiune la fel de nouă
      if (!v.deleted && known[k] === v.data) { rev[k] = t; continue; }
      apply.push([k, v]);
    }
    if (first) {
      first = false; clearTimeout(firstT);
      const remoteKeys = new Set(snap.docs.map(d => d.id));
      const cur = toDocs(window.MC_APP.state);
      // pe un dispozitiv nou: ce e doar local (și nu e setare/catalog) – întreb
      let localOnly = Object.keys(cur).filter(k => !remoteKeys.has(k) && !(k in known));
      if (remoteKeys.size && !hadMeta) {
        localOnly = localOnly.filter(k => k !== "settings" && k !== "catalog" && !k.startsWith("m_lib-"));
        // clienți cu același nume ca în cont = aceiași clienți
        const remoteClientNames = new Set(snap.docs.filter(d => d.id.startsWith("c_") && !d.data().deleted).map(d => { try { return JSON.parse(d.data().data).name; } catch (e) { return ""; } }));
        const dupCl = localOnly.filter(k => k.startsWith("c_") && remoteClientNames.has(JSON.parse(cur[k]).name));
        const ask = localOnly.filter(k => !dupCl.includes(k));
        const keep = ask.length ? await askLocalOnly(ask.map(k => label(k, cur[k]))) : false;
        const drop = new Set([...dupCl, ...(keep ? [] : ask)]);
        if (drop.size) await window.MC_APP.applyRemote(ST => { for (const k of drop) applyDoc(ST, k, null, true); });
        // setările și catalogul vin din cont
        for (const k of ["settings", "catalog"]) if (remoteKeys.has(k)) { delete rev[k]; }
      }
    }
    if (apply.length) {
      const cur = toDocs(window.MC_APP.state); let remerge = false;
      await window.MC_APP.applyRemote(ST => {
        for (const [k, v] of apply) {
          const local = cur[k], localChanged = dirty[k] || (local !== undefined && known[k] !== undefined && local !== known[k]);
          if (v.deleted) { if (localChanged && local !== undefined) { remerge = true; dirty[k] = Date.now(); } else { applyDoc(ST, k, null, true); delete known[k]; delete dirty[k]; } }
          else if (localChanged && local !== undefined) {
            // am modificări nesalvate în cloud la același document: le îmbin cu cele primite
            const m = merge3(known[k] ? JSON.parse(known[k]) : undefined, JSON.parse(local), JSON.parse(v.data));
            applyDoc(ST, k, m, false); known[k] = v.data; dirty[k] = Date.now(); remerge = true;
          } else { applyDoc(ST, k, JSON.parse(v.data), false); known[k] = v.data; delete dirty[k]; }
          rev[k] = v.updatedAt || 0;
        }
      });
      if (remerge && ready) { clearTimeout(pushT); pushT = setTimeout(pushNow, 250); }
    }
    saveMeta();
    if (!ready) {
      ready = true;
      await pushNow();
      // fișierele (poze, DXF) care nu sunt încă în cloud
      const files = await window.MC_APP.allFiles();
      for (const id in files) { const f = await getDoc(fileRef(id)).catch(() => null); if (!f || !f.exists()) await pushFile(id, files[id]); }
    }
    if (!Object.keys(dirty).length) setState(navigator.onLine ? "ok" : "offline");
  }, e => { console.error(e); clearTimeout(firstT); setState("err", errText(e)); });
}

export function initSync() {
  window.MC_SYNC = { push, pushFile, fetchFile, debug: () => ({ dirty: { ...dirty }, rev: { ...rev }, state, lastErr, dev: DEV }) };
  if (!firebaseConfig.apiKey) { setState("nocfg"); window.MC_SYNC = null; return; }
  const app = initializeApp(firebaseConfig);
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }), experimentalAutoDetectLongPolling: true });
  // fără ferestre pop-up (nu merg în aplicația Android / Windows)
  auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver });
  addEventListener("online", () => setState(user ? "ok" : state)); addEventListener("offline", () => user && setState("offline"));
  setState("login");
  onAuthStateChanged(auth, u => {
    if (unsub) { unsub(); unsub = null; }
    user = u; ready = false;
    if (u) start(); else setState("login");
  });
}
