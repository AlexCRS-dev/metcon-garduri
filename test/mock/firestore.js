// Firestore simulat: un server local ține documentele; ascultătorii verifică la 300 ms.
const API = "http://localhost:8790";
export const initializeFirestore = () => ({}), persistentLocalCache = () => ({}), persistentMultipleTabManager = () => ({});
export const collection = (db, ...p) => ({ path: p.join("/") });
export const doc = (a, ...p) => ({ path: (a.path ? [a.path, ...p] : p).join("/"), id: p[p.length - 1] });
const post = (path, data) => fetch(API + "/set", { method: "POST", body: JSON.stringify({ path, data }) });
export const setDoc = async (ref, data) => { await post(ref.path, data); };
export const writeBatch = () => { const ops = []; return { set: (r, d) => ops.push([r.path, d]), delete: r => ops.push([r.path, null]), commit: async () => { for (const [p, d] of ops) await post(p, d); } }; };
export const getDocs = async coll => { const r = await (await fetch(API + "/list?prefix=" + encodeURIComponent(coll.path + "/"))).json(); return { docs: (r.all || []).map(i => ({ ref: { path: i.path } })) }; };
export const getDocFromServer = async ref => getDoc(ref);
export const getDoc = async ref => { const r = await (await fetch(API + "/get?path=" + encodeURIComponent(ref.path))).json(); return { exists: () => r !== null, data: () => r }; };
export const onSnapshot = (coll, opts, cb, err) => {
  let since = 0, stop = false;
  const tick = async () => {
    if (stop) return;
    try {
      const r = await (await fetch(API + "/list?prefix=" + encodeURIComponent(coll.path + "/") + "&since=" + since)).json();
      if (since === 0 || r.items.length) {
        const mk = it => ({ id: it.path.split("/").pop(), data: () => it.data, metadata: { hasPendingWrites: false } });
        const all = r.all.map(mk), ch = r.items.map(it => ({ type: "modified", doc: mk(it) }));
        since = r.v; await cb({ docs: all, docChanges: () => ch });
      }
    } catch (e) { err && err(e); }
    setTimeout(tick, 300);
  };
  tick(); return () => { stop = true; };
};
